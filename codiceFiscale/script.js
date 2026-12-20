// Codice fiscale calculator.
// The code has 16 characters: surname (3) + first name (3) + year (2) + month (1)
// + day and sex (2) + municipality of birth (4) + check character (1).

const VOWELS = "AEIOU";
const MONTHS = "ABCDEHLMPRST"; // January ... December

// Values used for the check character, for characters in odd and even positions (1-based)
const ODD_VALUES = {
  0: 1, 1: 0, 2: 5, 3: 7, 4: 9, 5: 13, 6: 15, 7: 17, 8: 19, 9: 21,
  A: 1, B: 0, C: 5, D: 7, E: 9, F: 13, G: 15, H: 17, I: 19, J: 21, K: 2, L: 4, M: 18,
  N: 20, O: 11, P: 3, Q: 6, R: 8, S: 12, T: 14, U: 16, V: 10, W: 22, X: 25, Y: 24, Z: 23,
};

function evenValue(char) {
  return /\d/.test(char) ? Number(char) : char.charCodeAt(0) - 65;
}

// Uppercase letters only, without accents, spaces or apostrophes
function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "");
}

function splitLetters(text) {
  const letters = [...normalize(text)];
  return {
    consonants: letters.filter((c) => !VOWELS.includes(c)),
    vowels: letters.filter((c) => VOWELS.includes(c)),
  };
}

function surnamePart(surname) {
  const { consonants, vowels } = splitLetters(surname);
  return [...consonants, ...vowels, "X", "X", "X"].slice(0, 3).join("");
}

function firstNamePart(firstName) {
  const { consonants, vowels } = splitLetters(firstName);
  // With four or more consonants, the second one is skipped
  if (consonants.length >= 4) {
    return consonants[0] + consonants[2] + consonants[3];
  }
  return [...consonants, ...vowels, "X", "X", "X"].slice(0, 3).join("");
}

function datePart(year, month, day, sex) {
  const dayValue = sex === "F" ? day + 40 : day;
  return String(year).slice(-2) + MONTHS[month - 1] + String(dayValue).padStart(2, "0");
}

function checkCharacter(code15) {
  let sum = 0;
  [...code15].forEach((char, i) => {
    // i is 0-based, so even indexes are the odd positions
    sum += i % 2 === 0 ? ODD_VALUES[char] : evenValue(char);
  });
  return String.fromCharCode(65 + (sum % 26));
}

// ---------- Municipalities ----------

const placesByLabel = new Map();

function placeLabel([name, province]) {
  return province ? `${name} (${province})` : `${name} (former municipality)`;
}

function fillPlaces() {
  const datalist = document.getElementById("places");
  const fragment = document.createDocumentFragment();
  for (const place of MUNICIPALITIES) {
    const label = placeLabel(place);
    placesByLabel.set(label.toLowerCase(), place);
    const option = document.createElement("option");
    option.value = label;
    fragment.append(option);
  }
  datalist.append(fragment);
}

// Accepts the full label ("Roma (RM)") or just the name, if only one municipality has it
function findPlace(input) {
  const query = input.trim().toLowerCase();
  if (placesByLabel.has(query)) return placesByLabel.get(query);
  const matches = MUNICIPALITIES.filter(([name]) => name.toLowerCase() === query);
  const current = matches.filter(([, province]) => province);
  if (current.length === 1) return current[0];
  if (matches.length === 1) return matches[0];
  return matches.length > 1 ? "ambiguous" : null;
}

// ---------- Form ----------

const form = document.getElementById("cf-form");
const errorBox = document.getElementById("error");
const result = document.getElementById("result");
const codeOutput = document.getElementById("code");
const breakdown = document.getElementById("breakdown");
const copyButton = document.getElementById("copy");

function showError(message, field) {
  errorBox.textContent = message;
  errorBox.hidden = false;
  result.hidden = true;
  if (field) field.focus();
}

function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getMonth() !== month - 1 || year < 1900 || date > new Date()) return null;
  return { year, month, day };
}

function addPart(chars, explanation) {
  const item = document.createElement("li");
  const code = document.createElement("code");
  code.textContent = chars;
  const text = document.createElement("span");
  text.textContent = explanation;
  item.append(code, text);
  breakdown.append(item);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorBox.hidden = true;

  const firstName = form.firstName.value;
  const surname = form.surname.value;
  const sex = form.sex.value;

  if (!normalize(firstName)) return showError("Please enter a first name.", form.firstName);
  if (!normalize(surname)) return showError("Please enter a surname.", form.surname);

  const date = parseDate(form.birthDate.value);
  if (!date) return showError("Please enter a valid date of birth.", form.birthDate);

  const place = findPlace(form.place.value);
  if (place === "ambiguous") {
    return showError("More than one municipality has this name: pick the right one from the list.", form.place);
  }
  if (!place) return showError("Municipality not found: pick one from the list.", form.place);

  const parts = {
    surname: surnamePart(surname),
    firstName: firstNamePart(firstName),
    date: datePart(date.year, date.month, date.day, sex),
    place: place[2],
  };
  const code15 = parts.surname + parts.firstName + parts.date + parts.place;
  const check = checkCharacter(code15);

  codeOutput.textContent = code15 + check;
  breakdown.replaceChildren();
  addPart(parts.surname, "Surname: consonants first, then vowels, padded with X");
  addPart(parts.firstName, splitLetters(firstName).consonants.length >= 4
    ? "First name: 1st, 3rd and 4th consonant"
    : "First name: consonants first, then vowels, padded with X");
  addPart(parts.date.slice(0, 2), "Last two digits of the year of birth");
  addPart(parts.date[2], "Month of birth, as a letter");
  addPart(parts.date.slice(3), sex === "F" ? "Day of birth plus 40 (female)" : "Day of birth (male)");
  addPart(parts.place, `Cadastral code of ${placeLabel(place)}`);
  addPart(check, "Check character, calculated from the previous 15");

  copyButton.textContent = "Copy";
  result.hidden = false;
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(codeOutput.textContent);
    copyButton.textContent = "Copied!";
  } catch {
    copyButton.textContent = "Copy failed";
  }
});

fillPlaces();
