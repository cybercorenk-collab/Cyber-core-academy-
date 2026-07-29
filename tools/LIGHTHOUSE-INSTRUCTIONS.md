# Lighthouse & Accessibility Instructions

This document explains how to run Lighthouse and accessibility checks locally and in CI.

Local (quick):
1. Open Chrome and navigate to the page (open index.html or your staging URL).
2. Open DevTools > Lighthouse. Run audits for Performance, Accessibility, Best Practices, and SEO.

Using Lighthouse CLI:
1. Install Node.js and npm.
2. npm install -g @lhci/cli
3. Serve the site locally, e.g.:
   npx http-server -p 8080
4. Run:
   lhci autorun --collect.url=http://127.0.0.1:8080/index.html --collect.numberOfRuns=3

Accessibility (pa11y):
1. npm install -g pa11y
2. pa11y http://127.0.0.1:8080/index.html

CI suggestion:
- Use a dedicated Lighthouse CI server or GitHub Actions to run Lighthouse against a deployed preview URL (Netlify, Vercel, or GitHub Pages).
- Keep thresholds and fail the build only for regressions or critical failures.
