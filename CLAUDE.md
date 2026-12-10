@AGENTS.md
@rules.md

**Before running this app** (`npm run dev`, `npm run build`, `npm start`), re-read `rules.md` and
check the page content against it. Report any rule the app breaks before running it.

# playnest-munich
This is a responsive web application helping parents in and around Munich, Germany discover indoor play areas, toddler play cafés, museums and Eltern-Kind-Zentren. Users can filter venues by age group, region, price, amenities and MVV transit access, or use natural-language AI recommendations powered by Claude.

## How to run it
`npm run dev` starts it at http://localhost:3000

## How we work
- Next.js + Tailwind.
- Small changes, one at a time.
- Run the tests before saying "done". (There is no test suite yet, so for now run
  `npx tsc --noEmit`, `npm run lint` and `npm run build`.)

## Read when needed
- `rules.md` – content rules for the page
- `Notes.md` – project notes 