import Link from "next/link";

import { TABLE, TABLE_DATE, TABLE_NAME } from "@/content/table";
import type { Match } from "@/content/matches";
import { dayNumber, dayOf, monthShort, plainDate, weekday } from "@/lib/dates";
import { kickOff, outcome, sides, type Outcome } from "@/lib/matches";

const OUTCOMES: Record<Outcome, { word: string; className: string }> = {
  W: { word: "Won", className: "bg-leaf text-white" },
  D: { word: "Drew", className: "bg-mist text-royal ring-2 ring-inset ring-royal/40" },
  L: { word: "Lost", className: "bg-navy text-white" },
};

export function OutcomeBadge({ result }: { result: Outcome }) {
  const { word, className } = OUTCOMES[result];
  return (
    <span className={`poster inline-grid size-8 shrink-0 place-items-center rounded-full text-base ${className}`}>
      <span aria-hidden>{result}</span>
      <span className="sr-only">{word}</span>
    </span>
  );
}

/** One line in a list of fixtures or results. */
export function MatchRow({ match }: { match: Match }) {
  const date = kickOff(match);
  const { home, away, score } = sides(match);
  const result = outcome(match);

  return (
    <li>
      <Link href={`/matches/${match.id}`} className="group flex items-center gap-4 px-3 py-4 transition-colors hover:bg-mist focus-visible:-outline-offset-3 active:bg-mist md:gap-6 md:px-5">
        <span className="w-14 shrink-0 text-center text-royal">
          <span className="block text-sm font-semibold text-quiet">{weekday(date)}</span>
          <span className="poster tabular block text-3xl">{dayNumber(date)}</span>
          <span className="block text-sm font-semibold text-quiet">{monthShort(date)}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-snug group-hover:underline md:text-xl">
            {home} v {away}
          </span>
          <span className="mt-0.5 block text-quiet">
            {match.venue ?? (match.home ? "Home" : "Away")}, week {match.week}
          </span>
        </span>
        {result ? (
          <span className="flex shrink-0 items-center gap-3">
            <span className="poster tabular text-3xl text-royal">{score}</span>
            <OutcomeBadge result={result} />
          </span>
        ) : (
          <span className="shrink-0 text-right">
            <span className="tabular block text-lg font-bold">{match.time}</span>
            {match.provisional && <span className="block text-sm text-quiet">Provisional</span>}
          </span>
        )}
      </Link>
    </li>
  );
}

export function MatchList({ matches }: { matches: Match[] }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {matches.map((match) => (
        <MatchRow key={match.id} match={match} />
      ))}
    </ul>
  );
}

export function LeagueTable() {
  const wide = "hidden sm:table-cell";
  const cell = "tabular px-1.5 py-2.5 text-right sm:px-2.5";
  return (
    <div className="rounded-2xl border border-line bg-white px-2 pb-2 pt-4 sm:px-4">
    <table className="w-full">
      <caption className="pb-3 text-left text-quiet">
        {TABLE_NAME}, as of {plainDate(dayOf(TABLE_DATE))}
      </caption>
      <thead className="border-b-2 border-royal text-sm text-quiet">
        <tr>
          <th scope="col" className="py-2 pl-2 text-left font-semibold">
            <abbr title="Position" className="no-underline">Pos</abbr>
          </th>
          <th scope="col" className="px-2 py-2 text-left font-semibold">Team</th>
          <th scope="col" className={`${cell} font-semibold`}><abbr title="Played" className="no-underline">P</abbr></th>
          <th scope="col" className={`${cell} ${wide} font-semibold`}><abbr title="Won" className="no-underline">W</abbr></th>
          <th scope="col" className={`${cell} ${wide} font-semibold`}><abbr title="Drawn" className="no-underline">D</abbr></th>
          <th scope="col" className={`${cell} ${wide} font-semibold`}><abbr title="Lost" className="no-underline">L</abbr></th>
          <th scope="col" className={`${cell} font-semibold`}><abbr title="Goal difference" className="no-underline">GD</abbr></th>
          <th scope="col" className={`${cell} pr-3 font-semibold`}><abbr title="Points" className="no-underline">Pts</abbr></th>
        </tr>
      </thead>
      <tbody>
        {TABLE.map((row, index) => {
          const difference = row.goalsFor - row.goalsAgainst;
          const ours = row.team === "Nkwazi";
          return (
            <tr key={row.team} className={ours ? "bg-royal font-bold text-white [&>:first-child]:rounded-l-xl [&>:last-child]:rounded-r-xl" : "border-b border-line transition-colors hover:bg-mist"}>
              <td className="tabular py-2.5 pl-2">{index + 1}</td>
              <th scope="row" className={`px-2 py-2.5 text-left ${ours ? "font-bold" : "font-semibold"}`}>{row.team}</th>
              <td className={cell}>{row.played}</td>
              <td className={`${cell} ${wide}`}>{row.won}</td>
              <td className={`${cell} ${wide}`}>{row.drawn}</td>
              <td className={`${cell} ${wide}`}>{row.lost}</td>
              <td className={cell}>{difference > 0 ? `+${difference}` : String(difference).replace("-", "−")}</td>
              <td className={`${cell} pr-3 font-bold`}>{row.points}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
    </div>
  );
}
