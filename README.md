# Eduardo Fernández Zarza — Portfolio

I'm a second-year Multiplatform Application Development (FP DAM) student focused on data engineering with Python and SQL. I also build backend services with FastAPI. This bilingual portfolio brings together my projects, training, certificates, and résumé.

[Visit the portfolio in English](https://edufz17.github.io/portfolio/?lang=en) · [Ver el portfolio en español](https://edufz17.github.io/portfolio/?lang=es)

## Pages

Each section has its own HTML page and shareable URL. The header links directly to each section. At the end of each page, the navigation names the previous and next destinations. The last page links back to Home.

| Page | What you'll find |
| --- | --- |
| [Home](index.html) | An introduction, a Python profile, my résumé, and contact links. |
| [About](about.html) | My background, technical interests, and the work placement I'm looking for. |
| [Projects](projects.html) | PipelineETL and this portfolio, with links to their repositories. |
| [Certificates](certificates.html) | PDFs for Stanford Code in Place, Cambridge C1 English, and Backend with Python & FastAPI, alongside additional courses. |
| [Skills](skills.html) | Languages and tools I use for data engineering, database work and backend development. |
| [Education](education.html) | My current DAM studies and earlier Mechanical Engineering studies. |

## Featured project

[PipelineETL](https://github.com/edufz17/PipelineETL) is a separate project that tracks electricity prices in Spain.

- **Working pipeline.** Python fetches prices from Red Eléctrica de España by date range. It uses pandas to validate records and convert timestamps to UTC. PostgreSQL updates historical prices without duplicating rows and logs each run in an audit table.
- **FastAPI backend in development.** User lookup, password verification and JWT issuance are implemented. The next step is to expose historical prices through the API.
- **Planned dashboards.** I plan to use Streamlit to visualise prices retrieved from the API.

## Project structure

The HTML pages stay in the repository root so the existing page URLs and GitHub Pages entry point remain unchanged. Static files are grouped under `assets/` by type:

```text
portfolio/
├── .gitignore
├── AGENTS.md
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

## AI coding guidelines

[AGENTS.md](AGENTS.md) contains the project guidelines for AI coding agents, including editorial standards, bilingual updates and verification steps.

Git ignores the optional `.codex/` and `.agents/` directories at the project root. They can hold local Codex settings and reusable agent skills. Neither directory is required to run or deploy the portfolio.

## Run locally

From the repository root, start a static server with Python 3. The site uses HTML, CSS, and vanilla JavaScript and requires no build step or package installation.

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

[Open the local portfolio](http://127.0.0.1:5500/)

## Languages and navigation

- Switch between **EN** and **ES** on any page. Internal page links carry the selected language, so a URL such as `projects.html?lang=es` opens directly in Spanish.
- When the URL omits a valid language, the site checks `portfolio-lang` in `localStorage`, then the browser language. English is the fallback.
- Bookmarks from the original single-page site still work with JavaScript enabled. For example, `index.html#projects` redirects to `projects.html`. The new page links also work with JavaScript disabled, using the English HTML content.

## Résumé downloads

The résumé button on the home page downloads the version that matches the active language. If JavaScript is disabled, it downloads a bilingual PDF with the Spanish résumé on page 1 and the English résumé on page 2.

| Portfolio language | PDF | Download name |
| --- | --- | --- |
| English | [CV_Eduardo_EN.pdf](assets/documents/CV_Eduardo_EN.pdf) | `CV_Eduardo_Fernandez_Zarza_EN.pdf` |
| Spanish | [CV_Eduardo_ES.pdf](assets/documents/CV_Eduardo_ES.pdf) | `CV_Eduardo_Fernandez_Zarza_ES.pdf` |
| Both languages (without JavaScript) | [resume.pdf](assets/documents/resume.pdf) | `Eduardo-Fernandez-Zarza-CV.pdf` |

## Maintaining the site

| To update | Edit |
| --- | --- |
| Page content | The corresponding HTML file and its English and Spanish strings in [assets/js/i18n.js](assets/js/i18n.js). Keep the default English HTML in sync with the dictionary. |
| Navigation | The header and previous/next links are in each HTML file. [assets/js/main.js](assets/js/main.js) handles the mobile menu and redirects from old bookmarks. |
| Visual design | [assets/css/styles.css](assets/css/styles.css) defines the palette, typography, responsive layouts, and print styles. |
| Résumé | When updating either language version, update the corresponding page in [resume.pdf](assets/documents/resume.pdf) as well. |
| Certificates | Update the PDFs in [assets/documents/certificates/](assets/documents/certificates/) and their links in [certificates.html](certificates.html). |

I used AI coding agents for the initial scaffold, then reviewed and refined the bilingual content, project details, navigation, and responsive design.
