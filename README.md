# WatAir – Atmospheric Water Concept

WatAir explores a compact household system designed to collect moisture from ambient air, condense it and investigate safe water treatment.

## Mission and community perspective

WatAir is an independent development project with a long-term, public-benefit-oriented ambition: explore whether atmospheric water generation could one day complement existing water access in rural communities and villages facing water scarcity. This is a research direction, not a deployed aid programme. No village installations or potable-water performance have been demonstrated. Any future field project must be designed with local communities, independently tested for water quality, and assessed for energy, maintenance, climate suitability and affordability. WatAir is not currently a registered charitable/non-profit organisation.

## Website
Responsive HTML, CSS and JavaScript landing page with original SVG concept illustrations.

## Planned system
- Air intake and pre-filtering
- Cooling module and condensation
- Hygienic condensate collection and pump
- Multi-stage water treatment under development
- Sensors, control electronics and display
- Storage and dispensing
- Climate-zone, energy and water-quality testing

Planning targets: 2 litres per person per day, 90% target availability and approximately one day of tank buffer. These are engineering goals, not verified performance. Actual yield depends on temperature, humidity, energy consumption and operating conditions. Potability has not been demonstrated.

## Database

The PostgreSQL schema is maintained in [`schema.sql`](./schema.sql). It creates the minimal interest-registration table and indexes. This is a database definition file in the repository; it does not provision a hosted database or connect the API automatically. Apply it manually to a PostgreSQL database when the backend is deployed.

## Test-customer registration
The form collects first name, last name, email, optional phone number and country/region only. It deliberately does not collect dates of birth, home addresses, bank details, card data or payment information; these are unnecessary for an initial expression of interest. Never store payment credentials in this application.

The API stores registrations in PostgreSQL using parameterized queries, validation, rate limiting, a request-size limit and security headers.

### Run locally
1. Install Node.js 20+ and PostgreSQL.
2. Execute `schema.sql` in your database.
3. Copy `.env.example` to `.env` and set your database connection string.
4. Run `npm install` and `npm start`.
5. Visit `http://localhost:3000`.

GitHub Pages is static and cannot run this API. Deploy to a Node.js host with PostgreSQL support. Never commit `.env` or credentials.

Before collecting real registrations, add a complete privacy notice (controller, purpose, legal basis, recipients/processors, retention, rights and contact), deletion procedures, TLS and backups. Obtain appropriate adult/legal guidance before operating a public registration service. This README is not legal advice.
