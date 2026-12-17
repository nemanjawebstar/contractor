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
4. Services: Get a Quote (pre-selects the project in the quote form) + Learn more
5. Why Florida floors fail
6. Cost estimator (its button picks the project in the bottom quote form and attaches the estimate)
7. Recent projects: each one links to its own page and shows how long it took
8. Flake color picker
9. 4-step process
10. Google reviews
11. Warranty + financing
12. Service areas: compact county cards, every county and city links to its own page
13. FAQ: 5 questions with a sticky intro and a link to the full `/faq` page
14. Final quote form: the same 3-step form as the hero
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

## Other pages still to build

- `/faq` (the full list of questions; the home page shows 5)

## Project URLs

Each project in the gallery links to its own page (still to be built):

```
/project-highlights/waterfront-lanai   /project-highlights/pool-deck
/project-highlights/screened-pool-enclosure   /project-highlights/bike-storage-room
/project-highlights/backyard-patio   /project-highlights/covered-entry
```

## Still to confirm before launch

| Item | Where |
| --- | --- |
| Estimator prices other than garage flake | `PRICING` in `js/main.js` |
| Flake blend names and colors (illustrative) | `BLENDS` in `js/main.js` |
| Logo and photos are loaded from the current site's CDN | copy them into this repo before the old site is switched off |
| Lead delivery (forms don't send anywhere yet) | `sendLead()` in `js/main.js` |
| Warranty terms for exterior surfaces | warranty card, FAQ |
| Project durations (placeholders: 1–2 days) | gallery in `index.html` |
