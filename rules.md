# PlayNest Munich – Content Rules

These rules apply to everything shown on the page. Check this file before running the app
(`npm run dev`, `npm run build`, `npm start`) and before adding or changing any venue or page content.
If the app breaks a rule, report it before running and fix it (or ask) rather than ignoring it.

## 1. Only show content that makes sense on the page

- Show only information that is useful to parents looking for a place to go with their children.
- No placeholder, fake, sample or "lorem ipsum" content: no invented venues, addresses or prices.
- No leftover template content (create-next-app logos, starter icons, links to Vercel/Next.js docs).
- No empty, broken or meaningless elements (empty sections, dead links, labels with no value).

## 2. Show only verified information about each location

- Every venue must be a real place, checked against an official source: the venue's own website
  or another trustworthy, current source (e.g. the official city portal muenchen.de).
- Name, address, age range, prices, opening hours and amenities must match that source.
- Record for each venue where the information came from (source URL) and when it was last checked.
- If a detail cannot be verified, leave it out. Do not guess or estimate it.
- Never mark information as "approximate" or "verify yourself" as a way to show unchecked data.

## 3. Correct Google Maps location and MVV public transport directions

- Every venue must have a Google Maps link that opens the correct location: check that the pin
  matches the verified address and venue name.
- Every venue must show how to get there by MVV public transport: nearest station(s), mode
  (U-Bahn, S-Bahn, tram, bus), line numbers and walking time from the stop, all checked against
  MVV (mvv-muenchen.de) or the MVV journey planner.
- Offer a link to plan the trip with public transport (MVV journey planner or Google Maps transit
  directions) to the venue's address.
- Station names and line numbers must be current. Re-check them when MVV changes its network.

## 4. Works well on phones (mobile layout)

- The page must be fully usable on a phone, starting at a 360 px wide screen, in portrait and landscape.
- Layout follows the phone: single column, no sideways scrolling, nothing cut off or overlapping.
- Text is readable without zooming (body text at least 16 px); pinch-zoom must stay allowed.
- Buttons, filter chips and links are easy to tap: at least 44 × 44 px touch area, with space between them.
- Filters must not push the venue list far down on a phone (e.g. collapsed behind a "Show filters" button).
- Phone features work: address links open the phone's maps app/Google Maps, transit links open trip planning,
  and inputs use the right on-screen keyboard.
- Check the page in a phone-sized view (browser dev tools device mode or a real phone) before releasing changes.

## 5. Working safely

- **Never delete data.** Do not delete venues, files, folders, git history or user data. If something
  looks wrong or out of date, report it and ask first. Closed venues are only removed after the closure
  is confirmed by an official source and the owner agrees.
- **Never share passwords or keys.** API keys, passwords and tokens stay in `.env.local` (ignored by git).
  Never put them in code, commits, logs, chat messages, screenshots or requests to other services.
  Check that no key is included before every commit or push.
- **Test before saying "done".** Run `npx tsc --noEmit`, `npm run lint` and `npm run build`, and check
  the change in the running app (including phone view for page changes). Report any test that fails.
