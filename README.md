# GASC website

This is a buildless static website for the Gambling Addiction and Support Centre. Open `index.html` in a browser or serve the project directory with a static web server. Publish the HTML files, `css/`, `js/`, `assets/`, `robots.txt` and `sitemap.xml` at the web root.

## Before public launch

- Canonical URLs, Open Graph metadata and the sitemap use the website listed in the GASC organisational profile, `https://www.gasc.org.bw`. Set the host to serve `/` as the homepage.
- The GASC organisational profile is the source for registration, leadership, programmes and institutional contact details. Confirm the dedicated helpline number, programme availability and safeguarding policies before launch. Replace the demonstration articles and downloads with approved materials.
- The enquiry form performs local validation and sends no requests. Before enabling delivery, choose an approved provider or backend and add server-side validation, spam protection, retention controls and accurate submission feedback. Confirm the site's privacy notice before collecting any enquiry data.
- The header and footer use the supplied `assets/images/logo.jpeg`. The favicon is cropped from the same image.
- The hero is generated editorial imagery. It depicts no identified GASC staff or service recipient.
- The required Tailwind browser CDN, Google Fonts and Lucide depend on third-party availability. Custom CSS provides the core layout and styling when CDN assets are unavailable. Tailwind's documentation describes the browser CDN as a development tool. Review that trade-off before launch.
- Validate the deployed HTTPS site with Lighthouse and repeat keyboard and assistive-technology testing under the production configuration.

Shared layout and navigation are written into each page so the site works without JavaScript. Apply changes to the header and footer across all ten documents. Shared visual styles are in `css/styles.css`, with breakpoints in `css/responsive.css`.
