# Nkwazi Football Club website

The public site of Nkwazi FC, Lusaka. Next.js and TypeScript, one app, no database yet.

- Design rules: [docs/DESIGN.md](docs/DESIGN.md)
- What changed: [CHANGELOG.md](CHANGELOG.md)

## Run it

Needs Node.js 24 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Set `NEXT_PUBLIC_SITE_URL` to the public address before building for the live site (see
`.env.example`). Shared links, the sitemap and calendar subscriptions use it.

## Test on a phone

1. Put the phone and the computer on the same network.
2. Find the computer's IPv4 address (`ipconfig` on Windows). Use the Wi-Fi or Ethernet adapter,
   not a virtual one (WSL or Hyper-V).
3. Run `npm run dev` and open `http://<that address>:3000` on the phone.

`allowedDevOrigins` in `next.config.ts` covers `192.168.*.*` and `10.*.*.*`. Add your address
there if your network uses another range. Windows Firewall must allow Node.js on private networks.

## Pages

| Address | What it shows |
|---|---|
| `/` | Next match, latest news, season facts, flight path, fixtures, table, squad, kits, partners |
| `/matches` | Fixtures and Results tabs |
| `/matches/[id]` | One match: countdown or score, line-up, related news |
| `/table` | League table |
| `/team`, `/team/queens`, `/team/academy` | Players and staff, with a profile page for each |
| `/news`, `/news/[slug]` | News list and articles |
| `/club` | Story, ground and partners |

## Update the content

Most content is in `src/content/`:

| File | What it holds |
|---|---|
| `matches.ts` | Every fixture and result, in date order. Add `score` to record a result; remove `provisional` when a date is confirmed; add `ticketUrl` to show a Get tickets button |
| `table.ts` | The league table and the date it was correct |
| `news.ts` | Articles, newest first |
| `squad.ts` | The players and staff of every team, and team sheets. Missing details show a dash. A team with no players shows "Player" cards, and staff are made up to four with "Staff member" cards |
| `club.ts` | Ground, partners, contact details and social links. Empty contact details stay hidden |

### After a match

1. Add the `score` in `matches.ts`.
2. Update the rows and `TABLE_DATE` in `table.ts`. The table is not calculated from the results.
3. Raise `LAST_CHANGED` in `src/lib/calendar.ts` if any date changed.

The next match, countdown, form, results, flight path and calendar files follow from `matches.ts`.
A match leaves "next match" two hours after kick-off even if nobody has entered the score.

### Content that lives in components

| What | Where |
|---|---|
| Home page hero photo | `src/components/next-match.tsx` |
| Kit colours and images | `src/components/kit-room.tsx` |
| Club history | `src/app/club/page.tsx` |
| Menu and phone bottom bar | `src/components/site-nav.tsx` (the first five links form the bar) |
| Footer links | `src/components/site-frame.tsx` |
| Sitemap page list | `src/app/sitemap.ts` |

### Photos

Use original files, not copies forwarded through chat apps. For the hero, aim for a landscape
photo at least 2400px wide. Write a short description of each photo as its `alt` text. Get
parental consent before publishing photos or names of under-19 players.

## Checks

Run these before every pull request:

```bash
npm run typecheck && npm run lint && npm run build
```

Tests are kept local and are not committed (see `.gitignore`).
