# Change: Make Homepage Data Fully Dynamic

## Why
Currently, many elements across the site (like the header logo, contact info, footer, and homepage banners) are hardcoded in the React components. To allow for a future Admin Panel where non-technical users can manage the site content, all these elements must be fetched dynamically from a database. This ensures long-term maintainability and flexibility.

## What Changes
- Create a `site_settings` table to store global configuration (logo URL, company name, address, phone numbers, email, social links).
- Create a `banners` table specifically for the Hero slider (image URLs, title text, subtitle, links).
- Update the `Hero` component to fetch and render the `banners` table data.
- Update the `Header` and `Footer` components to fetch from `site_settings`.
- Update Supabase initialization SQL to include schemas and seed data for these new tables, keeping in mind the future integration of Cloudinary for image hosting (storing URLs as text).

## Impact
- Affected specs: `core-ui`
- Affected code: `src/components/layout/*`, `src/components/home/*`, Supabase SQL scripts.
