# GASC website

This is a buildless static website for the Gambling Addiction and Support Centre. Open `index.html` in a browser or serve the project directory with a static web server. Publish the HTML files, `css/`, `js/`, `assets/`, `robots.txt` and `sitemap.xml` at the web root.

## Before public launch

- Replace `https://gasc.example` in canonical URLs, Open Graph metadata, the sitemap and robots.txt with the approved HTTPS domain. Set the host to serve `/` as the homepage.
- Obtain GASC approval for organisational copy, leadership and history, service and programme status, referral channels, operating details, social profiles, impact figures, policies and safeguarding language. Replace the demonstration articles and resources with approved materials.
- The enquiry form performs local validation and sends no requests. Before enabling delivery, choose an approved provider or backend and add server-side validation, spam protection, retention controls and accurate submission feedback. Confirm the site's privacy notice before collecting any enquiry data.
- The hero is generated editorial imagery. It depicts no identified GASC staff or service recipient.
- The required Tailwind browser CDN, Google Fonts and Lucide depend on third-party availability. Custom CSS provides the core layout and styling when CDN assets are unavailable. Tailwind's documentation describes the browser CDN as a development tool. Review that trade-off before launch.
- Validate the deployed HTTPS site with Lighthouse and repeat keyboard and assistive-technology testing under the production configuration.

Shared layout and navigation are written into each page so the site works without JavaScript. Apply changes to the header and footer across all ten documents. Shared visual styles are in `css/styles.css`, with breakpoints in `css/responsive.css`.
