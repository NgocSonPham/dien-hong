# product-catalog Specification

## Purpose
TBD - created by archiving change add-corporate-website. Update Purpose after archive.
## Requirements
### Requirement: Industrial Equipment Catalog
The website MUST display a catalog of Diên Hồng's industrial products, organized into structured categories. Additionally, featured products MUST be surfaced directly on the homepage for immediate visibility.

#### Scenario: Browsing product categories
- **WHEN** a user navigates to the products section
- **THEN** they MUST see a list of categories such as "Garden Lighting", "Security Systems", and "Hardware Materials"

#### Scenario: Viewing featured products on homepage
- **WHEN** a user visits the homepage and scrolls down
- **THEN** they MUST see a section displaying featured products organized by category

### Requirement: Product Data Management
The system MUST store and retrieve product information using a Supabase PostgreSQL database.

#### Scenario: Retrieving a product
- **WHEN** a product detail page is loaded
- **THEN** the application MUST fetch the product's title, description, and images from Supabase

