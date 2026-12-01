# Karam Rabie | Full-Stack Developer Portfolio

A responsive, single-page portfolio presenting Karam Rabie's work across web applications, mobile applications, and business systems.

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/">
    <img src="img/og-image.png" alt="Karam Rabie portfolio preview" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/">Live portfolio</a>
  · <a href="https://github.com/Ka2410">GitHub profile</a>
  · <a href="https://wa.me/201211659075">WhatsApp</a>
</p>

## Overview

This repository contains the source for Karam's personal portfolio. The site is a static website hosted on GitHub Pages. It does not require a backend, database, environment variables, or a frontend build step.

The portfolio includes an introduction, personal and education information, technical skills, selected work, and contact options.

## Features

- Responsive desktop and mobile layouts.
- Dark and light appearance modes.
- Animated navigation between Home, About, Portfolio, and Contact.
- Project showcase with desktop and mobile previews.
- Project detail overlay with live-site links.
- Contact form that prepares a WhatsApp message.
- Downloadable CV.
- Search-engine and social-sharing metadata.

## Tech stack

| Area | Technologies |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3, Bootstrap 4.4.1 |
| Browser behavior | Vanilla JavaScript, jQuery 3.7.1 |
| UI utilities | Modernizr 2.8.0, Font Awesome 4.7 |
| Project showcase | Custom JavaScript and CSS, Codrops-derived components |
| Hosting | GitHub Pages |
| Quality checks | Node.js, ESLint, html-validate, Node test runner, Lighthouse CI |

This is intentionally a static HTML/CSS/JavaScript project. React or a bundler is not required to run it.

## Project structure

~~~text
.
├── .github/
│   └── workflows/
│       └── quality.yml
├── .gitignore
├── .htmlvalidate.json
├── .lighthouserc.json
├── .nojekyll
├── cv/
│   └── Karam-Rabie-CV.pdf
├── css/
│   ├── skins/
│   ├── style.css
│   └── work.css
├── fonts/
├── img/
│   ├── work/
│   └── og-image.png
├── js/
│   ├── contact.js
│   ├── mobile-ui.js
│   ├── work.js
│   └── supporting scripts
├── scripts/
│   └── check-site.mjs
├── tests/
│   └── site.test.mjs
├── 404.html
├── index.html
├── robots.txt
└── sitemap.xml
~~~

## Run locally

No install step is needed to preview the website.

**Python**

~~~bash
python -m http.server 8000
~~~

**Node.js**

~~~bash
npx --yes http-server .
~~~

Open http://localhost:8000.

Some live project previews may refuse to load inside an iframe. Use the **Open live** link to open those projects directly.

## Quality checks

Node.js 24 is used in CI. Node.js 22 or newer is recommended for local repository checks. From the repository root:

~~~bash
npm ci
npm run verify
~~~

The checks cover local file references, project preview assets, required SEO metadata, HTML validation, first-party JavaScript linting, JavaScript syntax, and smoke tests. GitHub Actions runs these checks for pull requests and updates. A scheduled Lighthouse audit checks performance, accessibility, best practices, and SEO on the deployed site.

## Deployment

The public site is:

**https://ka2410.github.io/Karam_Portfolio/**

This repository already has GitHub Pages deployments. The quality workflow in .github/workflows/quality.yml is validation-only; it does not replace or change the current Pages publishing source.

To review or change publishing settings, open **Settings → Pages** in this repository. Keep the current publishing source unless you intentionally migrate deployment. If publishing from a branch, select main and the repository root. If publishing through a workflow, retain the existing deployment workflow and Pages environment.

## Contact

- Portfolio: https://ka2410.github.io/Karam_Portfolio/
- WhatsApp: https://wa.me/201211659075
- Email: karam.rkaram8@gmail.com

## Credits and licensing

This repository combines original portfolio content and customizations with a commercial portfolio template and third-party libraries. Their licenses are not interchangeable.

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for the components identified in the source. No blanket open-source license is granted for the complete repository. The presence of the original template files in this public repository does not grant permission to reuse or redistribute them. Confirm the applicable ThemeForest license and permissions for client imagery before reusing any material.
