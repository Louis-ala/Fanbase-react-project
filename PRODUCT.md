# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, both confirmed: fans of Studio Ghibli who browse films, characters and places for pleasure; and the evaluators of a B3 React course project, who judge the quality of the React code and of the interface. The site is designed as a real fan site.

## Product Purpose
A French-language fan base for Studio Ghibli: browse the films, the characters (personnages) and the places (lieux), search and filter them, and follow the links between them (a film's characters, a character's films, a place's films and residents). Success: a fan can move from one film to its world and back without friction, and the project demonstrates solid React craft.

## Positioning
Not affiliated with Studio Ghibli. Its value is the cross-linking of films, characters and places from the public Ghibli API in one navigable French interface.

## Capabilities and Constraints
- React 19 + Vite + TypeScript, react-router. Tailwind CSS is allowed (user-approved).
- Data comes from `https://ghibliapi.vercel.app` (films, people, locations). Some fields are missing or set to "TODO"; the UI shows "Non renseigné".
- Film posters (`image`) are the only imagery the API provides; characters and places have no images.
- All copy is in French and must stay as written.
- Page structure and logic (hooks, fetching, filtering, routes) must not change; styling touches presentation only.

## Evidence on Hand
Film posters, titles, original Japanese titles, descriptions, directors, producers, release years, running times and Rotten Tomatoes scores from the API. No testimonials, user counts or partnerships exist; none may be invented.

## Product Principles
- The films lead: posters are the real imagery, everything else links back to them.
- Every list is a doorway: cards and links carry the visitor to related entries.
- Missing data is stated honestly, never hidden or invented.
- French copy and accessibility are fixed, design serves them.

## Accessibility & Inclusion
Preserve existing labels, ARIA roles (`alert`, `status`), `aria-live` regions, `aria-current` on navigation, `lang="ja"` on original titles, and visible keyboard focus.
