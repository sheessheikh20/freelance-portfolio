# Web Alchemist – Mohammad Shees Freelance Portfolio & Studio Engine

![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?logo=three.js)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-F7DF1E?logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Modern%20Luxury-1572B6?logo=css3)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)

An immersive, high-conversion freelance portfolio and design studio web experience built for **Mohammad Shees (Web Alchemist)**. Engineered with vanilla JavaScript, modern CSS luxury styling, Three.js WebGL fluid background shaders, custom physics cursor interactions, dynamic project case study modals, interactive cost calculators, and spam-protected lead acquisition forms.

---

## 🌟 Visual & Interactive Features

1. **WebGL Ambient Shaders & 3D Interactive Elements**:
   - `Three.js` ambient fluid wave canvas rendering responsive to cursor movement.
   - Interactive 3D glassmorphic lanyard & ID card.
   - 3D perspective browser mock tilt animation responding to mouse coordinates.

2. **Luxury Preloader & Motion Design**:
   - Counter sequence and branded SVG loader with smooth ease-out transitions.
   - Magnetized custom cursor with trailing dot and context-aware hover expansions.
   - Navbar glider indicator dynamically sliding beneath active navigational links.

3. **Lead Acquisition & Conversion Tools**:
   - **Interactive Cost Calculator**: Estimate custom web design, e-commerce, and SEO packaging costs with real-time price updates.
   - **Discovery Call Scheduler**: Modal flow for scheduling strategic discovery calls.
   - **Anti-Spam Inquiry Form**: Multi-field inquiry with invisible honeypot, regex validation, and rate-limiting.

4. **Industry Solution Explorer**:
   - Tailored landing sections for local businesses, specialty cafes, restaurants, clinics, and professional service brands.

---

## 📂 Project Architecture

```
freelance-portfolio/
├── index.html              # Core single-page studio portfolio
├── style.css               # Comprehensive luxury design tokens & responsive CSS
├── app.js                  # Master application orchestrator (Three.js, Modals, Forms, Preloader)
├── 404.html                # Branded high-aesthetic fallback page
├── privacy.html            # GDPR / Privacy policy documentation
├── terms.html              # Terms of service and client contract standards
├── sitemap.xml             # Search engine optimization index
├── robots.txt              # Web crawler access rules
├── logo.png / .svg         # Studio brandmarks and transparent assets
├── package.json            # Project definition and static preview server
├── .gitignore              # Ignored local files and node dependencies
└── README.md               # Master AI-ready technical documentation
```

---

## ⚡ Quick Start & Local Execution

### 1. Running Locally
Using Node.js:
```bash
git clone https://github.com/sheessheikh20/freelance-portfolio.git
cd freelance-portfolio
npm start
# Or: npx serve .
```

Using Python:
```bash
python -m http.server 3000
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🤖 AI Coding & Development Guide

When prompting an AI assistant to enhance, optimize, or build upon this portfolio:

1. **Modular Script Architecture (`app.js`)**:
   - Each feature is encapsulated in an isolated initialization function:
     - `initPreloader()`: Preloader timing & transition.
     - `initThreeJsBackground()`: WebGL scene, camera, plane geometry, and custom sine-wave vertex displacements.
     - `initCostCalculator()`: Dynamic pricing tier state logic.
     - `initProjectModals()`: Fullscreen case study drawer.
     - `initInquiryForm()`: Lead validation and dispatch.
   - Maintain this clean pattern when adding new features or sections.

2. **Performance & Three.js Memory Management**:
   - `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))` is enforced to preserve GPU frames on 4K / Retina displays.
   - Ensure resize event listeners use debouncing or requestAnimationFrame ticks.

3. **CSS Design Tokens (`style.css`)**:
   - Luxury Dark Palette: Pitch black `#070709`, Dark Slate `#0D0E12`, Accent Gold/Amber `#F59E0B`, Electric Indigo `#6366F1`.
   - Typography: Premium modern sans serif with high letter-spacing on subheadings (`tracking-widest`).

---

## 🎯 Unfinished Features & Development Roadmap

- [ ] **Email Dispatch Integration**: Connect inquiry form to Formspree, Resend, or SendGrid API serverless function.
- [ ] **Calendly / Cal.com Embedded Widget**: Replace static consultation modal with live booking calendar embed.
- [ ] **Dynamic CMS / Markdown Blog**: Lightweight headless CMS integration for case studies and engineering articles.
- [ ] **Lighthouse 100/100 Audit Optimization**: Convert all PNG mockups to next-gen WebP/AVIF formats with responsive `<picture>` tags.
