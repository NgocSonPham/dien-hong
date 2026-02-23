# Change: Improve Product Detail Page UI

## Why
The current product detail page (`/products/[slug]`) has a functional but visually uninspiring layout. The image placeholder is a flat box that says "No Image", the button alignment feels disconnected from the content, and the overall spacing and typography do not meet the "Impressive UI" criteria of the project. A redesign is required to make the product detail page look premium and engaging.

## What Changes
- Redesign the two-column grid.
- Implement a visually appealing placeholder for products without images (e.g., using glowing borders or industrial icons).
- Refine typography, spacing, and icon alignment for better readability.
- Add Framer Motion entrance animations to make the page load feel smoother.

## Impact
- Affected specs: `core-ui`
- Affected code: `src/app/products/[slug]/page.tsx`
