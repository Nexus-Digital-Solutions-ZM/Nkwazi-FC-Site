# Nkwazi Football Club website

The public site of Nkwazi FC, Lusaka. Next.js and TypeScript, one app, no database yet.

## Run it

Needs Node.js 24 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Set `NEXT_PUBLIC_SITE_URL` to the public address before building for the live site (see
`.env.example`). Shared links, the sitemap and calendar subscriptions use it.

## Update the content

Everything the club changes is in `src/content/`:

| File | What it holds |
|---|---|
| `matches.ts` | Every fixture and result. Add `score` to record a result; remove `provisional` when a date is confirmed; add `ticketUrl` to show a Get tickets button |
| `table.ts` | The league table and the date it was correct |
| `news.ts` | Articles, newest first |
| `squad.ts` | The players and staff of every team, and team sheets. Each person can have info, photos and videos, and players also have stats. Anything left out shows a dash. A team with no players shows "Player" cards, and staff are made up to four with "Staff member" cards |
| `club.ts` | Ground, partners, contact details and social links. Empty contact details stay hidden |

The next match, countdown, form, results and calendar files all follow from `matches.ts`.
A match leaves "next match" two hours after kick-off even if nobody has entered the score.

When dates change, also raise `LAST_CHANGED` in `src/lib/calendar.ts`.

## Checks

```bash
npm run typecheck && npm run lint && npm run build
```
