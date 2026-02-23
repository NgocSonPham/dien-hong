# Change: Add Featured Products to Homepage

## Why
Users visiting the homepage only see the hero banner and company information, but lack direct exposure to the actual products. Displaying featured products organized by category on the homepage increases engagement, improves conversion rates, and reduces the click depth required to view key offerings.

## What Changes
- Extract the product card UI from the `/products` page into a reusable `ProductCard` component.
- Build a new `FeaturedProducts` section on the homepage (`src/app/page.tsx`).
- Fetch products where `is_featured = true`, grouped and displayed by their respective `categories`.

## Impact
- Affected specs: `product-catalog`
- Affected code: `src/app/page.tsx`, `src/app/products/page.tsx`, new component `ProductCard`.
