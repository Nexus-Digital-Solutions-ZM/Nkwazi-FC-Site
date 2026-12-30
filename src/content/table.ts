export type TableRow = {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
};

/**
 * The day the table below was correct. It is shown beside the table.
 * The site shows goal difference only. For Red Arrows, Kabwe Warriors, Roan United and
 * Mutondo Stars, check the separate goals for and against before displaying them.
 */
export const TABLE_DATE = "2026-12-30";
export const TABLE_NAME = "Stream B";

export const TABLE: TableRow[] = [
  { team: "ZESCO United", played: 14, won: 7, drawn: 6, lost: 1, goalsFor: 24, goalsAgainst: 9, points: 27 },
  { team: "Green Eagles", played: 13, won: 7, drawn: 5, lost: 1, goalsFor: 21, goalsAgainst: 12, points: 26 },
  { team: "Green Buffaloes", played: 14, won: 5, drawn: 7, lost: 2, goalsFor: 17, goalsAgainst: 13, points: 22 },
  { team: "Chirundu United", played: 13, won: 5, drawn: 3, lost: 5, goalsFor: 14, goalsAgainst: 12, points: 18 },
  { team: "Red Arrows", played: 11, won: 4, drawn: 4, lost: 3, goalsFor: 14, goalsAgainst: 13, points: 16 },
  { team: "Kabwe Warriors", played: 13, won: 3, drawn: 6, lost: 4, goalsFor: 12, goalsAgainst: 13, points: 15 },
  { team: "Nkwazi", played: 14, won: 2, drawn: 9, lost: 3, goalsFor: 9, goalsAgainst: 11, points: 15 },
  { team: "Roan United", played: 13, won: 2, drawn: 7, lost: 4, goalsFor: 12, goalsAgainst: 16, points: 13 },
  { team: "Mufulira Wanderers", played: 13, won: 1, drawn: 6, lost: 6, goalsFor: 8, goalsAgainst: 15, points: 9 },
  { team: "Mutondo Stars", played: 14, won: 1, drawn: 5, lost: 8, goalsFor: 15, goalsAgainst: 32, points: 8 },
];
