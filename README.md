# Concrete Surface Pros — Home page redesign

Static home page (HTML, CSS, vanilla JS) for https://www.concretesurfaceprosfl.com/, built to turn visitors into quote requests.

```
index.html      page markup
css/styles.css  all styles (brand tokens are CSS variables at the top)
js/main.js      quote form, cost estimator, flake picker, nav, counters
```

Preview locally with any static server:

```bash
python3 -m http.server 5173
```

## Brand (from the current site)

| Token | Value |
| --- | --- |
| Navy (primary) | `#262261` |
| Red (buttons, accents) | `#BF272F` |
| Maroon | `#560A11` |
| Ghost white (light sections) | `#F8F8FF` |
| Headings | Poppins |
| Body | Roboto |

Business details, reviews, pricing ($4–$6/sq ft garages), warranty (lifetime, interior), services and service areas all come from the current site.

## Page structure

1. Slim header: logo left; links, phone and **Get Your Free Quote** button right
2. Hero with a 3-step quote form (project, size + timing, contact)
3. Proof bar: 5.0 Google rating, lifetime warranty, 1-day installs, 4 counties
4. Services (links to the existing service pages)
5. Why Florida floors fail: comparison table
6. Cost estimator (pre-fills the contact form)
7. Recent projects gallery
8. Flake color picker
9. 4-step process
10. Google reviews
11. Warranty + financing
12. Service areas: every county and city links to its own page
13. FAQ
14. Final quote form
15. Footer with services, service areas and company links

## Service area URLs

Each area links to its own page. These pages still need to be built:

```
/service-areas                      (overview)
/service-areas/hillsborough-county  /service-areas/tampa  /service-areas/brandon
/service-areas/riverview  /service-areas/plant-city  /service-areas/carrollwood
/service-areas/town-n-country  /service-areas/westchase
/service-areas/pinellas-county  /service-areas/st-petersburg  /service-areas/clearwater  /service-areas/largo
/service-areas/manatee-county  /service-areas/bradenton  /service-areas/palmetto
/service-areas/hernando-county  /service-areas/spring-hill  /service-areas/brooksville
```

## Still to confirm before launch

| Item | Where |
| --- | --- |
| Estimator prices other than garage flake | `PRICING` in `js/main.js` |
| Flake blend names and colors (illustrative) | `BLENDS` in `js/main.js` |
| Logo and photos are loaded from the current site's CDN | copy them into this repo before the old site is switched off |
| Lead delivery (forms don't send anywhere yet) | `sendLead()` in `js/main.js` |
| Warranty terms for exterior surfaces | warranty card, FAQ |
