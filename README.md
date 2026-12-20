# AleDRV.github.io

Il mio sito personale, pubblicato con [GitHub Pages](https://pages.github.com/) all'indirizzo **https://aledrv.github.io/**.

## Contenuti

La pagina principale ([`index.html`](index.html)) raccoglie i progetti che ho realizzato, molti dei quali seguendo i corsi di [Codecademy](https://www.codecademy.com/):

- **[Tea Cozy Website](https://aledrv.github.io/teaCozy/)**: una pagina statica in HTML e CSS per una sala da tè immaginaria. Il codice è nella cartella [`teaCozy/`](teaCozy/).
- **[Calcolatrice](https://aledrv.github.io/calcolatrice/)**: una calcolatrice web, ospitata in una repository a parte.
- **[Codice Fiscale Calculator](https://aledrv.github.io/codiceFiscale/)**: calcola il codice fiscale e ne spiega ogni parte. È la versione web di un mio programma in Python. Il codice è nella cartella [`codiceFiscale/`](codiceFiscale/).
- **[BMI Calculator](https://aledrv.github.io/bmiCalculator/)**: calcola l'indice di massa corporea da altezza e peso e mostra la fascia su una scala colorata. È la versione web di un mio programma in Python. Il codice è nella cartella [`bmiCalculator/`](bmiCalculator/).

In fondo alla pagina c'è anche la sezione **Certifications**, con i certificati dei corsi Codecademy che ho completato e il link per verificarli.

## Struttura

```
.
├── index.html          # Pagina principale del sito
├── 404.html            # Pagina mostrata per gli indirizzi inesistenti
├── robots.txt          # Istruzioni per i motori di ricerca
├── sitemap.xml         # Elenco delle pagine per i motori di ricerca
├── codiceFiscale/      # Calcolatore di codice fiscale
│   ├── index.html
│   ├── style.css
│   ├── script.js       # Logica di calcolo
│   └── municipalities.js  # Comuni e codici catastali
├── bmiCalculator/      # Calcolatore di BMI
│   ├── index.html
│   ├── style.css
│   └── script.js       # Calcolo e fasce di BMI
├── assets/
│   ├── css/style.css   # Stile della home (tema chiaro e scuro)
│   └── img/            # Favicon, anteprime dei progetti e immagine di condivisione
└── teaCozy/            # Progetto Tea Cozy
    ├── index.html
    └── resources/
        ├── CSS/style.css
        └── images/
```

## Vedere il sito in locale

Il sito è fatto solo di file statici, quindi basta aprire `index.html` nel browser. In alternativa si può avviare un piccolo server dalla cartella della repository:

```bash
python3 -m http.server 8000
```

e poi aprire http://localhost:8000.

## Pubblicazione

Ogni modifica unita al branch `main` viene pubblicata automaticamente da GitHub Pages.
