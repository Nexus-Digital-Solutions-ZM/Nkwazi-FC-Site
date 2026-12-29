import { CLUB, SITE_URL } from "@/content/club";
import type { Match } from "@/content/matches";
import { kickOff, sides } from "@/lib/matches";

const MATCH_MINUTES = 120;
/** Raise this when dates change, so that calendars accept the update. */
const LAST_CHANGED = "20261229T120000Z";

const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const escapeText = (text: string) => text.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n");

/** Calendar files allow at most 75 bytes on a line; longer ones continue after a space. */
function fold(line: string): string {
  const parts: string[] = [];
  let current = "";
  for (const character of line) {
    if (Buffer.byteLength(current + character) > 74) {
      parts.push(current);
      current = "";
    }
    current += character;
  }
  return [...parts, current].join("\r\n ");
}

function event(match: Match): string[] {
  const start = kickOff(match);
  const { home, away } = sides(match);
  const url = `${SITE_URL}/matches/${match.id}`;
  return [
    "BEGIN:VEVENT",
    `UID:${match.id}-${match.week}@nkwazi`,
    `DTSTAMP:${LAST_CHANGED}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(new Date(start.getTime() + MATCH_MINUTES * 60_000))}`,
    `SUMMARY:${escapeText(`${home} v ${away}`)}`,
    ...(match.venue ? [`LOCATION:${escapeText(match.venue)}`] : []),
    `DESCRIPTION:${escapeText(`${CLUB.competition}, week ${match.week}.${match.provisional ? " Date to be confirmed." : ""}\n${url}`)}`,
    `STATUS:${match.provisional ? "TENTATIVE" : "CONFIRMED"}`,
    `URL:${url}`,
    "END:VEVENT",
  ];
}

export function calendarFile(matches: Match[]): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nkwazi Football Club//Matches//EN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Nkwazi FC",
    "X-WR-TIMEZONE:Africa/Lusaka",
    ...matches.flatMap(event),
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function calendarResponse(matches: Match[], fileName: string): Response {
  return new Response(calendarFile(matches), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="${fileName}.ics"`,
    },
  });
}

/** On the live site this is a subscription, so a phone picks up date changes by itself. */
export const seasonCalendarUrl = SITE_URL.startsWith("https://")
  ? `${SITE_URL.replace("https://", "webcal://")}/matches/calendar.ics`
  : "/matches/calendar.ics";
