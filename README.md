# COSMOS — An Atlas of the Unknown

A dark-themed, responsive observatory landing page built as Level 1 for the Cognifyz Technologies Front-End Development internship. The site presents astronomy content in a single-page layout with glassmorphism navigation, structured cards, and a mobile hamburger drawer.

## What Is Inside

- **Fixed Glassmorphism Header (`#home` trigger):** Keeps brand identity (`COSMOS`), section navigation links, an `Explore ↗` callout, and a responsive hamburger button accessible while scrolling.
- **Hero Section (`#home`):** Full-width dark backdrop (`./images/universe_image.jpg`) with a gradient scrim, entry label, headline, short overview, and a primary CTA linking to `#solar-system`.
- **Our Little Corner of Infinity (`#solar-system`):** A 2-column card grid covering The Sun, The Inner Worlds, The Outer Giants, and Beyond the Planets using `./images/*.jpg` assets with `16 / 9` aspect ratios and custom framing (`object-position: 42% 50%` on the Sun).
- **Where Imagination Meets Reality (`#deep-space`):** A 3-column showcase for Nebulae, Galaxies, and Black Holes, mixing `object-fit: cover` and `object-fit: contain` depending on asset proportions.
- **Small Facts. Endless Questions. (`#field-notes`):** A 2-column numbered grid (01–06) layered over `./images/cosmic_web.jpg` covering planetary rotation, neutron stars, light-travel time, gravitational time dilation, vacuum acoustics, and star counts.
- **Footer:** Multi-column summary bar with tagline, atlas label, and copyright line.

## Technical Implementation

- **Markup & Styling:** Single-file `index.html` combining semantic sections (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), utility/layout classes inside `<style>`, and targeted inline styles for section backgrounds and spacing.
- **Responsive Behavior:**
  - `@media (max-width: 900px)`: Collapses `#nav-links` into a fixed dropdown menu controlled by `.is-open` and reveals `.hamburger-btn`.
  - `@media (max-width: 700px)`: Stacks `.solar-grid`, `.deep-grid`, and `.field-grid` into single-column layouts.
- **Interactivity:** Inline `<script>` toggles `.is-open` on `#nav-links`, swaps button glyphs (`☰` / `✕`), updates `aria-expanded`, and auto-closes the drawer when a navigation link is clicked.
- **Scrollbar Styling:** Hides WebKit scrollbars on `html` and `body` via `::-webkit-scrollbar { display: none; }`.

## Project Structure

```text
level-1/
├── index.html
└── images/
    ├── universe_image.jpg
    ├── sun.jpg
    ├── the_inner_world.jpg
    ├── outer_world.jpg
    ├── beyond_the_planets.jpg
    ├── nebulae.jpg
    ├── galaxies.jpg
    ├── black-holes.jpg
    └── cosmic_web.jpg
