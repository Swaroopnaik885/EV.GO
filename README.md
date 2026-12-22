# EV.GO — EV Industry Website Concept

EV.GO is a **fictional electric-mobility website concept** created as a collaborative portfolio demonstration. It showcases how we can design and develop a responsive website experience for an EV manufacturer, electric two-wheeler brand, or charging-infrastructure business.

**EV.GO is not an operating company, vehicle brand, product, charging-network operator, dealership, or commercial service.** All vehicle names, specifications, prices, reviews, addresses, map markers, contact details, and support flows are illustrative content. The demo does not process orders, bookings, support requests, or enquiries.

## What the project demonstrates

- Responsive multi-page website design.
- Product catalogue and product-detail interactions.
- Gallery and visual storytelling.
- Sample map interface with static illustrative markers.
- Accessible form interactions and local image previews.
- Front-end navigation, sliders, transitions, and micro-interactions.

## Technology

- HTML5, CSS, JavaScript (ES modules)
- Tailwind CSS 3.4.17, compiled and minified during deployment
- Sharp, used to convert oversized embedded PNG illustrations into optimized WebP assets
- Leaflet.js with OpenStreetMap tiles
- Figma
- GitHub Pages and GitHub Actions

## Run locally

Requirements: Node.js 22 or later and npm.

```bash
git clone https://github.com/Swaroopnaik885/EV.GO.git
cd EV.GO
npm install
npm run build
```

Then serve the repository root with a local static server. The production stylesheet is generated at `assets/css/tailwind.css`; the embedded PNG illustrations are extracted and converted to WebP during the build.

## Live demo

https://swaroopnaik885.github.io/EV.GO/

## Credits

Project idea and UI/UX design: [Sarthak V. Chatur](https://github.com/sarthakchatur4444).

Website development and implementation: Swaroop Naik.

This repository is a collaborative portfolio/learning project.