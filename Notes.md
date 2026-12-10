# PlayNest Munich – Notes

## Ask PlayNest (AI recommendations)

Requirements:
- The Ask PlayNest feature has to work properly.
- It must show the correct information for the query the user types in the box:
  the suggested venues must match what was asked (age, area, budget, transport, type of place),
  and only venues from our verified list may be suggested.
- It must always show ideas when someone asks something in this field, both for typed questions
  and for the example prompts.
- It must never display the message "Something went wrong. Please try again".
  If an answer can't be produced, show a helpful message (e.g. how to rephrase or broaden the
  question) and still offer relevant venues where possible.

Current status (9 Dec 2026):
- Not yet tested end-to-end: no Claude API key is set up on this machine, so every question
  currently returns an error message instead of ideas.
- The code in `app/api/recommend/route.ts` can still return "Something went wrong. Please try again."
  for unexpected errors – this breaks the requirement above and must be changed.

To do:
- Set up the API key (`ant auth login`, or `ANTHROPIC_API_KEY` in `.env.local`) and test real questions.
- Replace all generic error messages with helpful ones, and add a fallback that still suggests
  matching venues from the list when the AI is unavailable.
- Check the answers for a set of typical questions (different ages, areas, budgets, MVV lines,
  English and German) against the venue list.
