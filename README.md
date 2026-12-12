<div align="center">

# Sillage — Niche Perfume Boutique

<p align="center">
  <strong>English</strong> | <a href="README.fa.md">فارسی</a>
</p>

**Minimalist Luxury Niche Fragrance Storefront with Bilingual RTL/LTR Support, Volume Selection & Smart Cart**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge&logo=github)](https://arvinb1386.github.io/sillage/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%20v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<br />

<img src="docs/preview.png" alt="Sillage Catalog Preview" width="100%" />

</div>

---

## Live Demo

Explore the live storefront on GitHub Pages:  
**[https://arvinb1386.github.io/sillage/](https://arvinb1386.github.io/sillage/)**

---

## About the Project

**Sillage** is a luxury niche perfume boutique storefront crafted with an editorial, warm-stone minimalist aesthetic (`#F5F1EC` / `#171615`). Designed to mirror high-end artisanal fragrance houses, it prioritizes clean product framing, olfactory storytelling, and frictionless mobile-first shopping.

### Design & Visual System
- **Warm Editorial Minimalism**: Circular product medallions, crisp contrast, and refined typography pairing `IBM Plex Sans Arabic` with `Oswald`.
- **Full Bilingual Experience (FA / EN)**: Instant switching between Persian (`RTL`) and English (`LTR`) with localized pricing, categories, olfactory notes, and UI labels.
- **Fluid Micro-Interactions**: Smooth transitions for sheets, drawers, and catalog filtering powered by `motion`.

### Core Features & Shopping Flow
- **Olfactory Catalog & Smart Filtering (`CatalogSection`, `FragranceCard`)**: Filter fragrances by scent family (Woody, Citrus, Floral, Amber, Fresh & Herbal), search by name/notes, and sort by curated or price order.
- **Fragrance Detail Sheet (`ProductDetailSheet`)**: Displays top, heart, and base scent notes, concentration, longevity/sillage ratings, and dynamic bottle volume selection (`30ml`, `50ml`, `100ml`) with live price updates.
- **Smart Cart Drawer & Checkout (`CartDrawer`, `CheckoutModal`)**: Slide-over cart supporting per-volume line items, quantity adjustments, order summary, and streamlined checkout.
- **Wishlist & Orders Tracking (`WishlistView`, `OrdersView`)**: Persistent favorites management and interactive order history view, accessible via both desktop header and a floating mobile bottom navigation bar (`MobileBottomNav`).

---

## Full Page Preview

<details>
<summary>Click to view the full-page screenshot</summary>
<br />
<img src="docs/full-page.png" alt="Sillage Full Page Screenshot" width="100%" />
</details>

---

## Tech Stack

- **UI & State**: React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Motion & Icons**: Motion (Framer Motion), Lucide React
- **Build & Deployment**: Vite, GitHub Actions → GitHub Pages

---

## License

Licensed under the [MIT License](LICENSE).
