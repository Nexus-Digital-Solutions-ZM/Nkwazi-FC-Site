/**
 * Every league match of the season, first to last. To record a result, add `score`.
 * Everything else (next match, form, results, calendar) follows from this list.
 *
 * Weeks 10, 12 and 14 come from the club's own posters. The other dates and scores were
 * checked against two public sources and add up to Nkwazi's row in the league table.
 */
export type Match = {
  id: string;
  week: number;
  /** The day in Zambia, as YYYY-MM-DD. */
  date: string;
  /** Kick-off in Zambia, as HH:MM. */
  time?: string;
  opponent: string;
  home: boolean;
  venue?: string;
  score?: { nkwazi: number; opponent: number };
  /** Set until the club confirms the date. */
  provisional?: boolean;
  ticketUrl?: string;
};

const HOME_GROUND = "Edwin Imboela Stadium, Lusaka";

export const MATCHES: Match[] = [
  { id: "roan-united-home", week: 1, date: "2026-10-03", opponent: "Roan United", home: true, score: { nkwazi: 1, opponent: 2 } },
  { id: "chirundu-united-home", week: 2, date: "2026-10-10", opponent: "Chirundu United", home: true, score: { nkwazi: 0, opponent: 0 } },
  { id: "green-buffaloes-away", week: 4, date: "2026-10-18", opponent: "Green Buffaloes", home: false, score: { nkwazi: 0, opponent: 0 } },
  { id: "green-eagles-home", week: 5, date: "2026-10-24", opponent: "Green Eagles", home: true, score: { nkwazi: 0, opponent: 0 } },
  { id: "zesco-united-home", week: 6, date: "2026-10-31", opponent: "ZESCO United", home: true, score: { nkwazi: 0, opponent: 0 } },
  { id: "red-arrows-away", week: 7, date: "2026-11-04", opponent: "Red Arrows", home: false, score: { nkwazi: 1, opponent: 0 } },
  { id: "mufulira-wanderers-away", week: 3, date: "2026-11-15", opponent: "Mufulira Wanderers", home: false, score: { nkwazi: 1, opponent: 1 } },
  { id: "mutondo-stars-home", week: 8, date: "2026-11-19", opponent: "Mutondo Stars", home: true, score: { nkwazi: 0, opponent: 0 } },
  { id: "kabwe-warriors-away", week: 9, date: "2026-11-25", opponent: "Kabwe Warriors", home: false, score: { nkwazi: 1, opponent: 1 } },
  { id: "roan-united-away", week: 10, date: "2026-11-28", time: "15:00", opponent: "Roan United", home: false, venue: "Kafubu Stadium, Luanshya", score: { nkwazi: 1, opponent: 1 } },
  { id: "chirundu-united-away", week: 11, date: "2026-12-06", opponent: "Chirundu United", home: false, score: { nkwazi: 0, opponent: 3 } },
  { id: "mufulira-wanderers-home", week: 12, date: "2026-12-12", time: "15:00", opponent: "Mufulira Wanderers", home: true, venue: HOME_GROUND, score: { nkwazi: 2, opponent: 0 } },
  { id: "green-buffaloes-home", week: 13, date: "2026-12-20", opponent: "Green Buffaloes", home: true, score: { nkwazi: 1, opponent: 1 } },
  { id: "green-eagles-away", week: 14, date: "2026-12-30", time: "15:00", opponent: "Green Eagles", home: false, venue: "Independence Stadium, Choma", score: { nkwazi: 1, opponent: 2 } },
  { id: "zesco-united-away", week: 15, date: "2027-01-03", time: "15:00", opponent: "ZESCO United", home: false, venue: "Trade Fair" },
  { id: "red-arrows-home", week: 16, date: "2027-01-09", time: "15:00", opponent: "Red Arrows", home: true, provisional: true },
  { id: "mutondo-stars-away", week: 17, date: "2027-01-17", time: "15:00", opponent: "Mutondo Stars", home: false, provisional: true },
  { id: "kabwe-warriors-home", week: 18, date: "2027-01-23", time: "15:00", opponent: "Kabwe Warriors", home: true, provisional: true },
];
