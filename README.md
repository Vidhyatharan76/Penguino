# Penguino

**Cold-pressed. Never cooked. Unapologetically crisp.**

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=font-awesome&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=google-fonts&logoColor=white)
![Oxlint](https://img.shields.io/badge/Oxlint-000000?style=for-the-badge&logo=oxc&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

Penguino is a single-page marketing website for a small-batch botanical soda brand. It presents three cold-pressed sodas, the brand's pressing and carbonation story, and an About section.

**Live site:** https://penguino-nu.vercel.app/

## Features

- **Hero section:** "Crafted in the cold," with two calls to action ("Explore flavors" and "Read our story") and a product can image.
- **Flavors section:** three cards with animated entry:
  - Blood Orange & Rosemary: crisp citrus with herbal warmth
  - Ginger & Hibiscus: tart floral bite with slow heat
  - Yuzu & Mint: bright botanical lift and clean finish
- **About section:** the brand story ("Cold-pressed. Never cooked.") and three key figures: 2°C pressing temperature, 4.2 bar carbonation, 0% added syrups.
- **Footer:** site links, copyright, and credits.
- **Responsive navbar:** collapsible menu with Home, Flavors, About and Contact links.
- **Animations:** scroll and entry animations powered by Motion.

## Tech stack

| Area | Tools |
|---|---|
| UI | React 19, React DOM |
| Build | Vite 8, `@vitejs/plugin-react` |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), custom CSS |
| Animation | Motion (`motion/react`) |
| Icons | Lucide React, Font Awesome |
| Fonts | Google Fonts: Syne, Montserrat, Doto |
| Linting | Oxlint (React rules) |
| Hosting | Vercel |

## Project structure
```
Penguino/
├── index.html              # Vite entry HTML
├── vite.config.js          # React + Tailwind plugins
├── package.json
├── public/                 # favicon.svg, icons.svg
└── src/
    ├── main.jsx            # React root (StrictMode)
    ├── App.jsx             # Page layout: Navbar, Home, Flavors, About, Footer
    ├── index.css           # Global styles
    ├── App.css             # Font imports and app styles
    ├── assets/can.png      # Product image
    └── components/
        ├── Navbar/navbar.jsx
        ├── Home/home.jsx
        ├── Flavors/flavors.jsx
        ├── About/about.jsx
        └── Footer/footer.jsx
```

## Getting started

Requirements: Node.js and npm.

```bash
git clone https://github.com/Vidhyatharan76/Penguino.git
cd Penguino
npm install
npm run dev        # start the dev server
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Deployment

The site is deployed on Vercel from this repository. Build with `npm run build` and serve the `dist/` output.

## Known issues

- **Footer "Contact" link is broken.** The footer links to `#contact`, but no element on the page has that ID. The navbar's Contact link goes to `#footer`, which works. Fix it by pointing the footer link to `#footer` or adding a contact section with `id="contact"`.
- **Console 404 on page load.** `index.html` has no favicon link, so browsers request `/favicon.ico`, which does not exist. Add `<link rel="icon" href="/favicon.svg" />` to `index.html` to fix it.
- **Copyright year reads 2027** in the footer. Confirm that's intended.
- **Contact details are missing.** The Contact link has no real contact section yet.

## Credits

Made by Vidhyatharan.

## License

Licensed under the Apache License 2.0. See [LICENSE](LICENSE).
