## 1. Database Schema & Seeding
- [ ] 1.1 Create the `site_settings` table and insert initial seed data (logo, company name, contact info, social links).
- [ ] 1.2 Create the `banners` table and insert sample banner data for the homepage slider.

## 2. Frontend Integration
- [ ] 2.1 Refactor `src/components/layout/Header.tsx` to fetch `site_settings` for the logo and contact top-bar.
- [ ] 2.2 Refactor `src/components/layout/Footer.tsx` to fetch `site_settings` for company info and social links.
- [ ] 2.3 Refactor `src/components/home/Hero.tsx` to fetch and map over the `banners` data instead of hardcoded slides.
