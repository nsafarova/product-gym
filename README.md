# Product Gym (MVP)

Free PM interview practice with rubric based scoring. Built from the PM Prep Quest 2.0 product spec.

## What is in the MVP

- 3 levels with short lessons (PM Basics, Product Sense, Metrics)
- 30 practice questions across product sense, metrics, and behavioral
- Scored mock interview with a 3 minute timer, 5 criteria scored 1 to 5, tips, and a sample answer
- Progress page: answers, streak, XP, skill map, weakest criterion, history
- Guest mode, progress saved in the browser (localStorage)

## Run it

```
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY for real AI grading
npm run dev
```

Without a key the grader runs in demo mode (simple keyword checks, clearly labeled in the UI).

## Deploy

Push to GitHub and import into Vercel. Add `ANTHROPIC_API_KEY` as an environment variable.

## Not built yet (next in the spec)

- Email sign in and cross device sync (Supabase)
- Daily drill reminders
- Shareable profile
- Voice answers
- Rate limiting on /api/grade (add before sharing publicly, since each call costs API credit)
