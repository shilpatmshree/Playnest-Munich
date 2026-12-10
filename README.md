# PlayNest München

PlayNest helps parents in and around Munich find places to go with young children:
indoor play areas, toddler play cafés, museums and Eltern-Kind-Zentren (family centres).

## Features

- **28 verified venues** within about 40 km of München Hauptbahnhof. Each one is checked against
  its official website and shows its sources and the date it was last checked.
- **Filters** for type of place, age group (1–3, 3–6, 6–10), region, price, amenities
  (stroller access, changing table, café and more), MVV transport mode and walking time from the stop.
- **Getting there by MVV:** nearest stations, U-Bahn / S-Bahn / tram / bus lines and walking time,
  plus links to Google Maps and public-transport trip planning.
- **Ask PlayNest:** describe what you need in plain English or German (e.g. *"Rainy Sunday with a
  2-year-old in Schwabing, no car"*) and get matching venues with a reason for each, powered by
  Claude via OpenRouter. It only suggests venues from the verified list.
- **Mobile first:** works on phones from 360 px wide.

## Run it locally

1. Install dependencies:
   ```
   npm install
   ```
   The project's `.npmrc` only installs package versions that are at least 7 days old.
2. Copy `.env.example` to `.env.local` and add your OpenRouter API key:
   ```
   OPENROUTER_API_KEY=sk-or-...
   ```
   `.env.local` is ignored by git, so never commit your key. Without a key the venue list and
   filters still work; only Ask PlayNest is unavailable.
3. Start the app:
   ```
   npm run dev
   ```
   Then open http://localhost:3000.

## Project structure

| Path | What it is |
|---|---|
| `app/page.tsx` | The main page |
| `app/api/recommend/route.ts` | Ask PlayNest: sends the question to Claude and returns matching venues |
| `components/` | Venue list and filters, venue cards, the Ask PlayNest box |
| `lib/venues.ts` | The verified venue data with sources and MVV connections |
| `lib/filters.ts` | Filter logic |
| `rules.md` | Content rules every venue and page change must follow |
| `Notes.md` | Project notes and to-dos |

## Content rules

All venue information must come from official sources and be re-checked regularly. Google Maps
links and MVV directions must be correct, and the page must work well on phones. See
[`rules.md`](rules.md) for the full rules.

## Tech

Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript, and Claude Sonnet 5.5 via OpenRouter.
