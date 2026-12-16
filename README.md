<p align="center">
  <img src="docs/readme-banner.svg" width="100%" alt="Karam Rabie | Full-Stack Developer" />
</p>

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/"><img src="https://img.shields.io/badge/LIVE_PORTFOLIO-OPEN-8B3DFF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Open live portfolio" /></a>
  <a href="https://github.com/Ka2410/Karam_Portfolio/actions"><img src="https://img.shields.io/badge/QUALITY-CHECKS-242424?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions" /></a>
  <a href="https://wa.me/201211659075"><img src="https://img.shields.io/badge/CONTACT-WHATSAPP-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Contact on WhatsApp" /></a>
</p>

<p align="center">
  <strong>Web experiences · Mobile applications · Business systems</strong><br/>
  <sub>Designed with intention. Built to solve real problems. Presented with personality.</sub>
</p>

---

## The portfolio

I'm **Karam Rabie**, a software developer based in Egypt. I design and build digital products, from polished interfaces to complete business applications.

This repository contains the source code for my personal portfolio: a dark, editorial-style experience that brings selected projects, technical capabilities, and ways to connect into one place.

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/">
    <img src="img/og-image.png" width="100%" alt="Preview of the live Karam Rabie portfolio" />
  </a>
</p>

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/"><strong>Explore the live portfolio ↗</strong></a>
</p>

## Selected work

A selection of websites and digital products across different industries. Open each project in the portfolio to explore its presentation and visit the live experience where available.

| Project | Industry | Preview |
|---|---|---|
| **MEGAWRAT** | Local marketplace | [Desktop](img/work/mega-d.webp) · [Mobile](img/work/mega-m.webp) |
| **Human Machines** | Business / technology | [Desktop](img/work/hm-d.webp) · [Mobile](img/work/hm-m.webp) |
| **EGO** | Commerce | [Desktop](img/work/ego-d.webp) · [Mobile](img/work/ego-m.webp) |
| **Off Plan** | Real estate | [Desktop](img/work/off-d.webp) · [Mobile](img/work/off-m.webp) |
| **Alzamiliah** | Business | [Desktop](img/work/alz-d.webp) · [Mobile](img/work/alz-m.webp) |
| **Tower Top** | Real estate | [Desktop](img/work/tt-d.webp) |
| **KOVA Café** | Hospitality | [Desktop](img/work/kova-d.webp) · [Mobile](img/work/kova-m.webp) |
| **Derma Zone** | Healthcare | [Desktop](img/work/dz-d.webp) · [Mobile](img/work/dz-m.webp) |

<p align="center">
  <img src="img/work/mega-d.webp" width="49%" alt="MEGAWRAT desktop preview" />
  <img src="img/work/ego-d.webp" width="49%" alt="EGO desktop preview" />
</p>
<p align="center">
  <img src="img/work/kova-d.webp" width="49%" alt="KOVA Café desktop preview" />
  <img src="img/work/dz-d.webp" width="49%" alt="Derma Zone desktop preview" />
</p>

## A portfolio with a point of view

The interface uses a dark foundation, strong typography, generous spacing, and a vivid accent system. The appearance switcher lets visitors explore multiple color skins while the project presentation adapts between desktop and mobile previews.

<p align="center">
  <img src="docs/portfolio-purple.webp" width="32%" alt="Portfolio home in purple accent skin" />
  <img src="docs/portfolio-gold.webp" width="32%" alt="Portfolio home in gold accent skin" />
  <img src="docs/portfolio-red.webp" width="32%" alt="Portfolio home in red accent skin" />
</p>
<p align="center"><sub>One portfolio identity, three accent directions: purple, gold, and red.</sub></p>

| Core visual choices | What they achieve |
|---|---|
| Deep charcoal surfaces | Keep attention on content and project imagery |
| Purple, gold, red and other accent skins | Give the interface personality without changing its structure |
| Large editorial headings | Make the information hierarchy immediate |
| Project-specific desktop and mobile previews | Show the work in the context it was designed for |
| Motion and compact navigation | Keep the experience expressive and easy to explore |

## What you can explore

- **Home:** a clear introduction to my work and engineering focus.
- **About:** background, education, and technical direction.
- **Portfolio:** categorized projects with dedicated detail views, screenshots, and live links.
- **Contact:** a direct contact flow that prepares a WhatsApp message.
- **CV:** a downloadable résumé.
- **Appearance:** selectable color skins for a more personal browsing experience.

## Technology

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=171717" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white" alt="Bootstrap" />
  <img src="https://img.shields.io/badge/jQuery-0769AD?style=flat-square&logo=jquery&logoColor=white" alt="jQuery" />
  <img src="https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages" />
</p>

| Layer | Tools |
|---|---|
| Structure | HTML5 |
| Styling | CSS3, Bootstrap 4.4.1 |
| Interactions | Vanilla JavaScript, jQuery 3.7.1 |
| UI utilities | Modernizr, Font Awesome |
| Hosting | GitHub Pages |
| Quality | Node.js, ESLint, html-validate, Node test runner, Lighthouse CI |

This is a lightweight static site. There is no application server or frontend build step required for a local preview.

## Run locally

**Requirements:** Python 3 or Node.js.

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx --yes http-server .
```

Then open [http://localhost:8000](http://localhost:8000).

Some external projects may block iframe embedding. Use their **Open live** links to visit them directly.

## Project structure

```text
.
├── .github/workflows/   # Automated quality workflow
├── cv/                  # Downloadable résumé
├── css/                 # Main styles, skins, and portfolio presentation
├── docs/                # Repository artwork and documentation assets
├── fonts/               # Local font assets
├── img/
│   ├── work/            # Desktop and mobile project previews
│   └── ...              # Profile, social, and interface imagery
├── js/                  # Navigation, interactions, and project data
├── scripts/             # Static site verification
├── tests/               # Smoke and contract tests
├── index.html           # Portfolio entry point
└── 404.html             # Custom not-found page
```

## Quality checks

Run the full verification suite from the repository root:

```bash
npm ci
npm run verify
```

The checks cover:
- Local asset and project-preview references
- SEO metadata and static-site contracts
- HTML validation
- JavaScript lint and syntax
- Automated smoke tests

GitHub Actions runs the quality workflow for repository changes. Lighthouse CI is configured separately for scheduled or manual audits.

## Deployment

The published portfolio is available at [ka2410.github.io/Karam_Portfolio](https://ka2410.github.io/Karam_Portfolio/). GitHub Pages serves the static site from the repository's configured publishing source. The quality workflow validates changes; it is separate from the Pages deployment process.

## Connect

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/"><img src="https://img.shields.io/badge/PORTFOLIO-8B3DFF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>
  <a href="https://github.com/Ka2410"><img src="https://img.shields.io/badge/GITHUB-171717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://wa.me/201211659075"><img src="https://img.shields.io/badge/WHATSAPP-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" /></a>
</p>

<p align="center"><sub>Built and maintained by Karam Rabie · Egypt</sub></p>

---

<sub><strong>Credits & licensing:</strong> This repository combines original portfolio content and customizations with a commercial portfolio template and third-party libraries. Licenses are not interchangeable. See <a href="ATTRIBUTIONS.md">ATTRIBUTIONS.md</a> for identified components. No blanket open-source license is granted for the complete repository. Confirm template and client-media permissions before reuse.</sub>
