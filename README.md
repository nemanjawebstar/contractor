# Concrete Surface Pros — Home page

Static home page (HTML, CSS, vanilla JS) for concretesurfacepros.com, built to drive estimate requests.

```
index.html      page markup
css/styles.css  all styles (brand colors are CSS variables at the top)
js/main.js      quote form, cost estimator, before/after slider, flake picker
```

Open `index.html` through any static server, for example:

```bash
python3 -m http.server 5173
```

## Conversion features

- Multi-step quote form in the hero (project type, size and timing, then contact)
- Sticky header with click-to-call, plus a sticky Call / Free Estimate bar on mobile
- Proof bar with stats and trust badges
- Comparison table (us vs typical epoxy job vs DIY kit)
- Instant cost estimator that pre-fills the contact form
- Before/after slider and project gallery
- Interactive flake color picker
- 4-step process, reviews, written warranty, financing, FAQ
- Final contact form with a "what happens next" list

## Placeholders to replace before launch

| Item | Where |
| --- | --- |
| Brand colors | `:root` variables at the top of `css/styles.css` |
| Phone `(555) 555-0199`, email, hours, license # | `index.html` (search for `555`), footer |
| Rating 4.9 / 250+ reviews, 1,200+ floors, 15-year warranty | hero, proof bar, reviews, JSON-LD in `<head>` |
| Review cards and featured-project quote | `#reviews` and `#work` sections, use real Google reviews |
| Photos (Unsplash stock) | all `images.unsplash.com` URLs, replace with real job photos |
| Before/after pair | `#beforeAfter`, use a real pair from one job and remove the simulated "before" filter in CSS |
| Estimator prices | `PRICING` object at the top of `js/main.js` |
| Financing terms | announcement bar, estimator footnote, financing card |
| Lead delivery | `sendLead()` in `js/main.js`, connect to the client's CRM or form service |
