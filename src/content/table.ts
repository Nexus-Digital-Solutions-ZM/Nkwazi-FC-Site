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

/** The day the table below was correct. It is shown beside the table. */
export const TABLE_DATE = "2026-12-29";
export const TABLE_NAME = "Stream B";

export const TABLE: TableRow[] = [
  { team: "ZESCO United", played: 13, won: 6, drawn: 6, lost: 1, goalsFor: 21, goalsAgainst: 9, points: 24 },
  { team: "Green Eagles", played: 12, won: 6, drawn: 5, lost: 1, goalsFor: 19, goalsAgainst: 11, points: 23 },
  { team: "Green Buffaloes", played: 13, won: 5, drawn: 6, lost: 2, goalsFor: 17, goalsAgainst: 13, points: 21 },
  { team: "Chirundu United", played: 13, won: 5, drawn: 3, lost: 5, goalsFor: 14, goalsAgainst: 12, points: 18 },
  { team: "Nkwazi", played: 13, won: 2, drawn: 9, lost: 2, goalsFor: 8, goalsAgainst: 9, points: 15 },
  { team: "Kabwe Warriors", played: 11, won: 3, drawn: 5, lost: 3, goalsFor: 12, goalsAgainst: 12, points: 14 },
  { team: "Red Arrows", played: 8, won: 3, drawn: 3, lost: 2, goalsFor: 10, goalsAgainst: 8, points: 12 },
  { team: "Roan United", played: 12, won: 2, drawn: 6, lost: 4, goalsFor: 11, goalsAgainst: 15, points: 12 },
  { team: "Mutondo Stars", played: 13, won: 1, drawn: 5, lost: 7, goalsFor: 15, goalsAgainst: 29, points: 8 },
  { team: "Mufulira Wanderers", played: 12, won: 0, drawn: 6, lost: 6, goalsFor: 5, goalsAgainst: 14, points: 6 },
];
