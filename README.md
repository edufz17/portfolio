# Eduardo Fernández Zarza — Portfolio

I'm a second-year Multiplatform Application Development (FP DAM) student interested in Python, backend development, and data engineering. This bilingual portfolio brings together my projects, training, certificates, and résumé.

[Visit the portfolio in English](https://edufz17.github.io/portfolio/?lang=en) · [Ver el portfolio en español](https://edufz17.github.io/portfolio/?lang=es)

## Pages

Each section has its own HTML page and shareable URL. The header links directly to each section. At the end of each page, the navigation names the previous and next destinations. The last page links back to Home.

| Page | What you'll find |
| --- | --- |
| [Home](index.html) | An introduction, a Python profile, my résumé, and contact links. |
| [About](about.html) | My background, technical interests, and the work placement I'm looking for. |
| [Projects](projects.html) | PipelineETL and this portfolio, with links to their repositories. |
| [Certificates](certificates.html) | PDFs for Stanford Code in Place, Cambridge C1 English, and Backend with Python & FastAPI, alongside additional courses. |
| [Skills](skills.html) | Languages, frameworks, and tools I work with. |
| [Education](education.html) | My current DAM studies and earlier Mechanical Engineering studies. |

The featured **PipelineETL** project collects Spanish electricity prices from Red Eléctrica de España, validates them with pandas and updates PostgreSQL without duplicating historical records. Each run is logged in an audit table. The FastAPI backend is in development. It already supports user lookup, password verification and JWT issuance. Planned Streamlit dashboards will use the API to display prices. [Explore the pipeline repository](https://github.com/edufz17/PipelineETL)

## Project structure

The HTML pages stay in the repository root so the existing page URLs and GitHub Pages entry point remain unchanged. Static files are grouped under `assets/` by type:

```text
portfolio/
├── index.html
├── about.html
├── projects.html
├── certificates.html
├── skills.html
├── education.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── i18n.js
│   │   └── main.js
│   ├── images/
│   │   ├── favicon.svg
│   │   └── surface.svg
│   └── documents/
│       ├── CV_Eduardo_EN.pdf
│       ├── CV_Eduardo_ES.pdf
│       ├── resume.pdf
│       └── certificates/
│           ├── FastAPI.pdf
│           ├── cambridge-c1.pdf
│           └── stanford-code-in-place.pdf
└── README.md
```

## Run locally

From the repository root, start a static server with Python 3. The site uses HTML, CSS, and vanilla JavaScript and requires no build step or package installation.

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

[Open the local portfolio](http://127.0.0.1:5500/)

## Languages and navigation

- Switch between **EN** and **ES** on any page. Internal page links carry the selected language, so a URL such as `projects.html?lang=es` opens directly in Spanish.
- On a first visit without a language in the URL, the site uses a saved preference if available, then the browser language. English is the fallback.
- Bookmarks from the original single-page site still work with JavaScript enabled. For example, `index.html#projects` redirects to `projects.html`. The new page links also work with JavaScript disabled, using the English HTML content.

## Maintaining the site

| To update | Edit |
| --- | --- |
| Page content | The corresponding HTML file and its English and Spanish strings in [assets/js/i18n.js](assets/js/i18n.js). Keep the default English HTML in sync with the dictionary. |
| Navigation | The header and previous/next links are in each HTML file. [assets/js/main.js](assets/js/main.js) handles the mobile menu and redirects from old bookmarks. |
| Visual design | [assets/css/styles.css](assets/css/styles.css) defines the palette, typography, responsive layouts, and print styles. |
| Downloads | The résumé link follows the active language and downloads the [English](assets/documents/CV_Eduardo_EN.pdf) or [Spanish](assets/documents/CV_Eduardo_ES.pdf) CV as `CV_Eduardo_Fernandez_Zarza_EN.pdf` or `CV_Eduardo_Fernandez_Zarza_ES.pdf`. Without JavaScript, it downloads [both versions](assets/documents/resume.pdf), English first. [Certificate PDFs](assets/documents/certificates/) are served directly. |

I used AI coding agents for the initial scaffold, then reviewed and refined the bilingual content, project details, navigation, and responsive design.
