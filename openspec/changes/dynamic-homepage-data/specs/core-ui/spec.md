## MODIFIED Requirements
### Requirement: Dynamic Content Architecture
The application MUST rely on a database for all primary informational content to support a future Admin Panel. Hardcoding text, logos, or banner images directly in the frontend components is strictly prohibited. 

#### Scenario: Updating Site Information
- **WHEN** the site administrator updates the global `site_settings` in the database
- **THEN** the Header logo, top-bar contact info, and Footer details MUST automatically reflect the new data without code deploys.

#### Scenario: Updating Homepage Banners
- **WHEN** the site administrator adds a new active banner to the `banners` table
- **THEN** the Hero slider on the homepage MUST automatically include the new banner in its rotation.
