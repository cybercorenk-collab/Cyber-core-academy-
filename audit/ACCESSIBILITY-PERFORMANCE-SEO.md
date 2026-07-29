# Accessibility, Performance & SEO Audit

This file contains the prioritized audit and Lighthouse checklist generated for the CyberCore Academy landing page.

## High priority (must fix)

- Add meaningful alt attributes to every informative image. Use empty `alt=""` for decorative images.
- Ensure color contrast meets WCAG AA for text at all sizes. Run a contrast checker for muted text on dark backgrounds.
- Keep semantic landmarks (<main>, <nav>, <header>, <footer>) — done — and ensure correct focus order.
- Add keyboard accessibility for off-canvas mobile menu (trap focus when open).
- Avoid conveying information using color only. Add screen-reader text for badges/labels.
- Add `rel="noopener noreferrer"` to external links that open in new tabs.

## Performance (high impact)

- Preload fonts using `<link rel="preload" as="font" crossorigin>`.
- Serve optimized/compressed images (WebP/AVIF) and include width/height to prevent CLS.
- Inline critical CSS for above-the-fold (hero) and defer non-critical styles.
- Minify production CSS/JS and enable GZIP/Brotli on the server.
- Reduce unused CSS through splitting or PurgeCSS.

## SEO (quick wins)

- Expand JSON-LD to include `offeredCourse` objects for each course.
- Add `og:image` and `twitter:image` meta tags with proper image sizes.
- Generate sitemap.xml and robots.txt.
- Use descriptive anchor text for links.

## Medium priority / polish

- Replace placeholder SVGs with accessible SVGs or add `aria-hidden` if decorative.
- Make mobile CTAs larger for touch targets.
- Add ARIA live regions and proper success/failure messages for forms.

## Lighthouse checklist

- Performance: preload fonts, compress images, cache assets, reduce JS bundle size.
- Accessibility: add alt text, ARIA roles, keyboard navigation, and test with axe.
- Best Practices & SEO: manifest.json, social preview images, HTTPS, and structured data.

## How to test

- Run Lighthouse in Chrome DevTools or `lighthouse-ci`.
- Use Axe DevTools or `pa11y` for accessibility.
- Use WebPageTest for performance profiling.

---

If you want, I can create `manifest.json`, `sitemap.xml`, and sample social preview images next — tell me which to prioritize.