# ShipYard — Coastal Product Storefront

A responsive product catalogue built with Next.js and TypeScript, featuring coastal and outdoor essentials.

## Live Website

https://divijatatapudi-svg.github.io/shipyard/

## Features

- Responsive product catalogue with 8 products.
- Reusable ProductCard component.
- Dynamic product detail pages.
- Static generation with generateStaticParams.
- Optimized local product images using next/image.
- Locally optimized fonts using next/font.
- Lazy-loaded Reviews component.
- Page-specific metadata.
- Loading, error and not-found states.
- GitHub Pages deployment using GitHub Actions.

## Technology Stack

- Next.js
- React
- TypeScript
- CSS
- next/image
- next/font
- GitHub Actions
- GitHub Pages

## Getting Started

Clone the repository:

```bash
git clone https://github.com/divijatatapudi-svg/shipyard.git
cd shipyard
npm install
npm run dev

### Production checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The static export is generated in `out/`.

## Lighthouse Mobile Results

- Performance: 96/100
- Accessibility: 95/100
- Best Practices: 100/100
- SEO: 100/100

First Contentful Paint: 1.0s
Largest Contentful Paint: 1.9s

## Public Links

Repository: https://github.com/divijatatapudi-svg/shipyard

Live Website: https://divijatatapudi-svg.github.io/shipyard/
