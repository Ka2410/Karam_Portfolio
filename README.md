<p align="center">
  <img src="docs/readme-banner.svg" width="100%" alt="Karam Rabie personal portfolio banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=2500&pause=900&color=F2C14E&center=true&vCenter=true&width=760&lines=A+personal+portfolio;Static+HTML+%2B+CSS+%2B+JavaScript;Designed+to+showcase+real+work" alt="Animated portfolio description" />
</p>

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/"><img src="https://img.shields.io/badge/Live-Portfolio-F2C14E?style=for-the-badge&logo=googlechrome&logoColor=15110a" alt="Live portfolio" /></a>
  <a href="https://github.com/Ka2410/Karam_Portfolio/actions"><img src="https://img.shields.io/badge/Quality-GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="Quality workflow" /></a>
  <a href="https://wa.me/201211659075"><img src="https://img.shields.io/badge/Contact-WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" /></a>
</p>

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/">
    <img src="img/og-image.png" alt="Karam Rabie portfolio website preview" width="100%" />
  </a>
</p>

<p align="center">
  <a href="#-overview">Overview</a> ·
  <a href="#-experience-map">Experience</a> ·
  <a href="#-technology">Technology</a> ·
  <a href="#-run-locally">Run locally</a> ·
  <a href="#-quality-gates">Quality</a>
</p>

---

## ✦ Overview

This repository contains the source for **Karam Rabie's personal developer portfolio**. It is a static website hosted on GitHub Pages, built to present professional background, technical skills, selected work, and contact options without requiring a backend or frontend build framework.

The site intentionally stays close to the browser platform: HTML, CSS, and JavaScript are enough for the current experience.

## ✨ Experience Map

| Area | What visitors can do |
|---|---|
| Home | Understand the developer's focus and navigate the portfolio |
| About | Read background, education, and technical direction |
| Portfolio | Browse project previews and open project details |
| Contact | Start a contact flow that prepares a WhatsApp message |
| CV | Open the downloadable résumé |
| Appearance | Switch supported color modes and visual skins |

### A closer look

<p align="center">
  <img src="img/work/mega-d.webp" width="48%" alt="MEGAWRAT desktop project preview" />
  <img src="img/work/ego-d.webp" width="48%" alt="EGO desktop project preview" />
</p>
<p align="center">
  <img src="img/work/kova-d.webp" width="48%" alt="KOVA desktop project preview" />
  <img src="img/work/off-d.webp" width="48%" alt="Off Plan desktop project preview" />
</p>

<details>
  <summary><strong>More project preview pairs</strong></summary>
  <p align="center">
    <img src="img/work/alz-d.webp" width="48%" alt="Alzamiliah desktop project preview" />
    <img src="img/work/tt-d.webp" width="48%" alt="Tower Top desktop project preview" />
  </p>
  <p align="center">
    <img src="img/work/zay-d.webp" width="48%" alt="Zay project desktop preview" />
    <img src="img/img-mobile.jpg" width="48%" alt="Portfolio mobile layout preview" />
  </p>
</details>

## 🧭 Experience Map

```mermaid
flowchart TD
    A[Visitor opens portfolio] --> B[Home and About]
    B --> C[Browse project cards]
    C --> D[Open project details]
    D --> E[Visit live project]
    B --> F[Contact]
    F --> G[Prepare WhatsApp message]
```

## 🧱 Technology

| Layer | Implementation |
|---|---|
| Structure | HTML5 |
| Styling | CSS3, Bootstrap 4.4.1 |
| Browser behavior | Vanilla JavaScript, jQuery 3.7.1 |
| UI utilities | Modernizr 2.8.0, Font Awesome 4.7 |
| Project presentation | Custom JavaScript/CSS with documented third-party components |
| Hosting | GitHub Pages |
| Quality | Node.js, ESLint, html-validate, Node test runner, Lighthouse CI |

This is intentionally a static HTML/CSS/JavaScript project. React or a bundler is not required to run it.

## Project structure

```text
.
├── .github/workflows/   # Automated quality checks
├── cv/                  # Downloadable CV
├── css/                 # Core styles, skins, and work styles
├── fonts/               # Local font assets
├── img/
│   ├── work/            # Desktop/mobile project previews
│   └── og-image.png     # Social preview image
├── js/                  # Navigation, contact, and work logic
├── scripts/             # Static verification
├── tests/               # Smoke and contract tests
├── index.html
├── 404.html
├── robots.txt
└── sitemap.xml
```

## ▶️ Run Locally

No dependency installation is required for a basic preview.

**Python**
```bash
python -m http.server 8000
```

**Node.js**
```bash
npx --yes http-server .
```

Open http://localhost:8000.

Some live project previews may block iframe embedding. Use the project's **Open live** link to visit those sites directly.

## ✅ Quality Gates

From the repository root:

```bash
npm ci
npm run verify
```

Checks cover local file references, preview assets, SEO metadata, HTML validation, first-party JavaScript lint, syntax, and smoke tests. GitHub Actions runs validation on changes. Lighthouse CI is configured as a separate scheduled/manual audit.

## 🚀 Deployment

The published site is:

**https://ka2410.github.io/Karam_Portfolio/**

The quality workflow is validation-only; it does not replace the current GitHub Pages publishing source. Review **Settings → Pages** before changing publishing configuration.

## 📜 Credits & Licensing

This repository combines original portfolio content and customizations with a commercial portfolio template and third-party libraries. Licenses are not interchangeable.

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for the components identified in the source. No blanket open-source license is granted for the complete repository. Confirm the applicable template license and client-media permissions before reuse.

## 📬 Contact

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/"><img src="https://img.shields.io/badge/Website-Visit-F2C14E?style=for-the-badge" alt="Website" /></a>
  <a href="https://wa.me/201211659075"><img src="https://img.shields.io/badge/WhatsApp-Message-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" /></a>
  <a href="https://github.com/Ka2410"><img src="https://img.shields.io/badge/GitHub-Ka2410-171717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub profile" /></a>
</p>
