<p align="center">
  <img src="docs/readme-banner.svg" width="100%" alt="Karam Rabie | Full-Stack Developer" />
</p>

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/"><strong>↗ OPEN LIVE PORTFOLIO</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Ka2410">GITHUB</a>
  &nbsp; · &nbsp;
  <a href="https://wa.me/201211659075">CONTACT</a>
</p>

<p align="center">
  <strong>FULL-STACK DEVELOPER</strong><br>
  Web applications · Mobile experiences · Business systems
</p>

---

## The person behind the work

I'm **Karam Rabie**, a software developer based in Egypt.

I build digital experiences across the stack: from the interface people interact with to the functionality and workflows that make a product useful. My focus is practical software, clear user journeys, and details that make each project feel considered.

This repository contains the source code for my personal portfolio website.

<p align="center">
  <img src="img/dark.jpg" width="190" alt="Karam Rabie" />
</p>

## The portfolio, in its own visual language

The website uses a dark canvas, bold white typography, and a changeable accent color. **Gold is the default skin**. Purple, red, and other available skins are alternate choices in the site's color switcher, not separate brand identities.

The README follows the same system: charcoal, white, and the portfolio's default gold accent.

<p align="center">
  <img src="docs/portfolio-gold.webp" width="100%" alt="Portfolio homepage with its default gold accent" />
</p>

<details>
  <summary><strong>See the alternate color skins</strong></summary>
  <br>
  <p align="center">
    <img src="docs/portfolio-purple.webp" width="49%" alt="Portfolio with an alternate purple accent" />
    <img src="docs/portfolio-red.webp" width="49%" alt="Portfolio with an alternate red accent" />
  </p>
  <p align="center"><sub>The layout and identity stay consistent while the accent color changes.</sub></p>
</details>

## Selected work

Eight projects are currently presented in the portfolio, grouped by the kind of product or business they serve.

| Project | Category | What it is |
|---|---|---|
| [MEGAWRAT](https://megawrat.online) | Apps | A local marketplace and services platform for 10th of Ramadan City. |
| [Human Machines](https://team-hm.com/login) | Apps | A coaching platform entry point for diet, training, and progress. |
| [EGO](https://ka2410.github.io/EGO/) | Commerce | A streetwear storefront with an interactive, character-led shopping experience. |
| [Off Plan](https://off-plan.sa/) | Real estate | A bilingual property portal for projects, listings, and enquiries. |
| [Alzamiliah](https://alzamiliah.com/ar) | Real estate | A corporate website for a Saudi real-estate development and investment company. |
| [Tower Top](https://towertop-eg.com) | Real estate | A construction and finishing company website. |
| [KOVA Café](https://ka2410.github.io/KOVA-CAFE/) | Hospitality | A bilingual café brand experience with menu and WhatsApp reservations. |
| [Derma Zone](https://dermazone.clinic/) | Healthcare | A bilingual dermatology, beauty, and laser clinic website. |

### A closer look

<p align="center">
  <a href="img/work/mega-d.webp"><img src="img/work/mega-d.webp" width="49%" alt="MEGAWRAT desktop website preview"></a>
  <a href="img/work/ego-d.webp"><img src="img/work/ego-d.webp" width="49%" alt="EGO desktop storefront preview"></a>
</p>
<p align="center">
  <a href="img/work/kova-d.webp"><img src="img/work/kova-d.webp" width="49%" alt="KOVA Café desktop website preview"></a>
  <a href="img/work/dz-d.webp"><img src="img/work/dz-d.webp" width="49%" alt="Derma Zone desktop website preview"></a>
</p>

Each project detail in the live portfolio includes its own description, capabilities, and available desktop or mobile previews. Open the live project links above to experience the actual websites.

## How the portfolio is built

| Area | Implementation |
|---|---|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 4.4.1 |
| Interactions | JavaScript, jQuery 3.7.1 |
| UI utilities | Modernizr, Font Awesome |
| Typography | Poppins, Open Sans |
| Hosting | GitHub Pages |

The portfolio is a static website. There is no application server or frontend build step required to run it locally.

## Run it locally

**Requirements:** Python 3 or Node.js.

```bash
# Clone the repository
git clone https://github.com/Ka2410/Karam_Portfolio.git
cd Karam_Portfolio

# Start a local server
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

You can also use Node.js:

```bash
npx --yes http-server .
```

## Quality checks

Install dependencies and run the repository checks:

```bash
npm ci
npm run verify
```

The verification suite checks local asset references, project preview contracts, HTML, JavaScript, and automated tests. GitHub Actions runs the quality workflow for repository changes.

## Repository map

```text
.
├── .github/workflows/   # Automated quality checks
├── css/                 # Layout, responsive styles, and color skins
├── cv/                  # Downloadable CV
├── docs/                # README artwork and visual references
├── img/
│   └── work/            # Project desktop and mobile screenshots
├── js/                  # Site interactions and portfolio project data
├── scripts/             # Static-site verification
├── tests/               # Automated tests
├── index.html           # Portfolio entry point
└── 404.html             # Custom not-found page
```

## Let's connect

<p align="center">
  <a href="https://ka2410.github.io/Karam_Portfolio/"><strong>LIVE PORTFOLIO</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Ka2410">GITHUB</a>
  &nbsp; · &nbsp;
  <a href="https://wa.me/201211659075">WHATSAPP</a>
  &nbsp; · &nbsp;
  <a href="mailto:karam.rkaram8@gmail.com">EMAIL</a>
</p>

<p align="center"><sub>Designed and built by Karam Rabie · Egypt</sub></p>

---

<sub><strong>Credits and licensing:</strong> This repository contains original portfolio work alongside a commercial Tunis portfolio template and third-party libraries. The repository does not grant a blanket license to reuse the complete source or its visual assets. See <a href="ATTRIBUTIONS.md">ATTRIBUTIONS.md</a> for attribution and licensing notes.</sub>
