// BMI calculator: BMI = weight (kg) / height (m)².
// Port of a Python command-line program, with the same categories.

// Categories from the highest to the lowest. Each one starts at `min` (inclusive).
const BANDS = [
  { min: 40.01, label: "Class III obesity (very severe)", range: "over 40", color: "#e5484d" },
  { min: 35.01, label: "Class II obesity (severe)", range: "35.01 – 40", color: "#f06a3a" },
  { min: 30.01, label: "Class I obesity (severe)", range: "30.01 – 35", color: "#f5933a" },
  { min: 25.01, label: "Overweight", range: "25.01 – 30", color: "#f2c84b" },
  { min: 18.51, label: "Normal weight", range: "18.51 – 25", color: "#4cc38a" },
  { min: 17.51, label: "Slightly underweight", range: "17.51 – 18.5", color: "#4fb8d6" },
  { min: 16.01, label: "Underweight", range: "16.01 – 17.5", color: "#5b8def" },
  { min: -Infinity, label: "Severe thinness", range: "16 or less", color: "#8b6cf0" },
];

function calculateBmi(weightKg, heightM) {
  return weightKg / heightM ** 2;
}

// The categories are defined to two decimals, so the BMI is rounded the same way
function findBand(bmi) {
  const rounded = Math.round(bmi * 100) / 100;
  return BANDS.find((band) => rounded >= band.min);
}

// Accepts both "1.75" and "1,75"
function parseNumber(text) {
  const value = text.trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(value) ? Number(value) : NaN;
}

// ---------- Page ----------
const form = document.getElementById("bmi-form");
const errorBox = document.getElementById("error");
const result = document.getElementById("result");
const bmiOutput = document.getElementById("bmi");
const categoryLabel = document.getElementById("category");
const marker = document.getElementById("marker");
const bandsBody = document.getElementById("bands");

// Category table, from the lowest to the highest
for (const band of [...BANDS].reverse()) {
  const row = document.createElement("tr");
  row.dataset.label = band.label;
  row.style.setProperty("--band", band.color);
  row.innerHTML = "<td></td><td></td>";
  row.cells[0].textContent = band.range;
  row.cells[1].textContent = band.label;
  bandsBody.append(row);
}

function showError(message, field) {
  errorBox.textContent = message;
  errorBox.hidden = false;
  result.hidden = true;
  field.focus();
}

// Position on the gauge, which goes from BMI 14 to 42
function gaugePosition(bmi) {
  const percent = ((bmi - 14) / (42 - 14)) * 100;
  return Math.min(100, Math.max(0, percent));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorBox.hidden = true;

  const heightField = form.elements.height;
  const weightField = form.elements.weight;
  const height = parseNumber(heightField.value);
  const weight = parseNumber(weightField.value);

  if (Number.isNaN(height) || height <= 0) {
    return showError("Enter your height in metres, e.g. 1.75.", heightField);
  }
  if (height > 3) {
    return showError("Height must be in metres: for 175 cm, enter 1.75.", heightField);
  }
  if (height < 0.5) {
    return showError("Enter a height between 0.5 and 3 metres.", heightField);
  }
  if (Number.isNaN(weight) || weight < 2 || weight > 500) {
    return showError("Enter your weight in kilograms, between 2 and 500.", weightField);
  }

  const bmi = calculateBmi(weight, height);
  const band = findBand(bmi);

  bmiOutput.textContent = bmi.toFixed(2);
  categoryLabel.textContent = band.label;
  result.style.setProperty("--band", band.color);
  marker.style.left = gaugePosition(bmi) + "%";

  for (const row of bandsBody.rows) {
    row.classList.toggle("current", row.dataset.label === band.label);
  }

  result.hidden = false;
});
