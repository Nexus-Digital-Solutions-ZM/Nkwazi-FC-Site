import { MATCHES, type Match } from "@/content/matches";

const DEFAULT_KICK_OFF = "15:00";
/** How long after kick-off a match still counts as being played. */
const MATCH_LENGTH_MS = 2 * 60 * 60 * 1000;

export type Outcome = "W" | "D" | "L";

/** Zambia is two hours ahead of UTC all year. */
export function kickOff(match: Match): Date {
  return new Date(`${match.date}T${match.time ?? DEFAULT_KICK_OFF}:00+02:00`);
}

export function isPlayed(match: Match, now: Date): boolean {
  return match.score !== undefined || now.getTime() >= kickOff(match).getTime() + MATCH_LENGTH_MS;
}

export function isUnderWay(match: Match, now: Date): boolean {
  return !isPlayed(match, now) && now >= kickOff(match);
}

const byDate = (a: Match, b: Match) => kickOff(a).getTime() - kickOff(b).getTime();

/** Matches still to finish, soonest first. The first one is the next match. */
export function upcoming(now: Date, matches: Match[] = MATCHES): Match[] {
  return matches.filter((match) => !isPlayed(match, now)).sort(byDate);
}

/** Finished matches, latest first. One without a score is waiting for its result. */
export function played(now: Date, matches: Match[] = MATCHES): Match[] {
  return matches.filter((match) => isPlayed(match, now)).sort(byDate).reverse();
}

export function outcome(match: Match): Outcome | undefined {
  if (!match.score) return undefined;
  const { nkwazi, opponent } = match.score;
  if (nkwazi === opponent) return "D";
  return nkwazi > opponent ? "W" : "L";
}

/** The last few results, oldest first, as they are read in a form guide. */
export function form(now: Date, count = 5): { match: Match; result: Outcome }[] {
  return played(now)
    .flatMap((match) => {
      const result = outcome(match);
      return result ? [{ match, result }] : [];
    })
    .slice(0, count)
    .reverse();
}

export function findMatch(id: string): Match | undefined {
  return MATCHES.find((match) => match.id === id);
}

/** The other league meeting with the same opponent this season. */
export function otherMeeting(match: Match): Match | undefined {
  return MATCHES.find((other) => other.opponent === match.opponent && other.id !== match.id);
}

/** Both sides in the usual order, home team first. */
export function sides(match: Match): { home: string; away: string; score?: string } {
  const [home, away] = match.home ? ["Nkwazi", match.opponent] : [match.opponent, "Nkwazi"];
  if (!match.score) return { home, away };
  const { nkwazi, opponent } = match.score;
  return { home, away, score: match.home ? `${nkwazi}-${opponent}` : `${opponent}-${nkwazi}` };
}
