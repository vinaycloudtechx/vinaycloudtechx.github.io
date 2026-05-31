# Portfolio & DevSecOps Platform - Change Log & Features

This project represents the portfolio website and interactive DevSecOps tooling platform for Vinay. The site has been refactored into a high-performance, modular multi-page system with dynamic client-side generators and responsive styling adjustments.

## Core Features & Multi-Page Architecture

### 1. Modular HTML Split
The application is separated into 5 discrete, standalone page views:
- **`index.html`** (Home Portfolio): General introduction, interactive terminal CLI, visual orb animation, stats, and contact form.
- **`dso.html`** (DevOps Second Opinion): Platform listing target incident rates, comparison statistics, and quick error submission interface.
- **`products-dashboard.html`** (Product Hub): Dashboard showing available interactive tools.
- **`idea-generator.html`** (AI DevOps Idea Generator): Custom multi-cloud configuration builder producing DevOps architecture blueprints.
- **`viral-generator.html`** (Viral Tech Topic Generator): Dynamic copywriter producing custom hook angles, titles, and draft posts for tech topics.

### 2. Universal Config & Style Assets
- **`config.js`**: Holds global configuration data (e.g., social links, theme default, rates, email details).
- **`script.js`**: Handles theme switching, page state persistence, terminal output commands, and generator compiler logic. Safe element wrappers prevent JavaScript console exceptions across pages.
- **`style.css`**: Standardizes global styling rules, responsive utility columns, and glassmorphism UI variables.

---

## Technical Enhancements & Bug Fixes

### 1. Rebranding & Spacing Optimizations
- **Twitter to X Rebranding**: Renamed all Twitter handles and labels to "X". Upgraded the global FontAwesome CDN stylesheet reference from `v6.4.0` to `v6.5.2` to enable the brand icon `fa-x-twitter`.
- **Spacing Compressions**: Reduced resource card padding to `1rem` and internal element gaps to `0.4rem` to eliminate excessive empty space.
- **Single-Row Layout**: Arranged all 8 profiles (GitHub, LinkedIn, Notion, Vercel, Netlify, YouTube, Medium, and X) into a single row on desktop utilizing an 8-column CSS grid.

### 2. Bright Theme Globe Adjustments
- Resolved dark-on-dark contrast issues on the rotating cloud globe component:
  - Globe nodes (`.cloud-node`) transition to a light background (`rgba(255, 255, 255, 0.95)`) in light mode.
  - Icon glyphs color defaults to the dark slate text primary (`#0f172a`) for maximum legibility.
  - Custom tooltips (`::before`) utilize light backgrounds and soft borders.
  - Rotation orbits and grids adapt to a subtle dark opacity outline.

### 3. Discuss & Contact Form Prefill Integration
- Configured discuss/feedback buttons on both generator pages.
- Clicking "Discuss" caches the blueprint scenario into `localStorage` and routes the user to `index.html#contact`.
- Upon homepage load, a listener automatically injects the draft message into the text area, focuses the element, and scrolls the view smoothly to the form before clearing the storage item.
