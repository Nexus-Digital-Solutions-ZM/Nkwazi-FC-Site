export type Photo = { src: string; alt: string };

/** Leave out anything the club has not given: the page shows a dash. */
type Person = {
  name: string;
  nationality?: string;
  joined?: string;
  previousClub?: string;
  about?: string;
  /** `photo` is on the card; `actionPhoto` replaces it on hover. */
  photo?: Photo;
  actionPhoto?: Photo;
  photos?: Photo[];
  videos?: { title: string; href: string }[];
};

export type Player = Person & {
  number?: number;
  captain?: boolean;
  position?: "Goalkeeper" | "Defender" | "Midfielder" | "Forward";
  /** YYYY-MM-DD. Not shown for a team with an age group, whose players may be children. */
  dateOfBirth?: string;
  heightCm?: number;
  foot?: "Right" | "Left" | "Both";
  stats?: {
    appearances?: number;
    starts?: number;
    minutes?: number;
    goals?: number;
    assists?: number;
    yellowCards?: number;
    redCards?: number;
    cleanSheets?: number;
  };
};

export type StaffMember = Person & { role?: string; qualifications?: string };

/** Names and numbers as printed on the club's team sheet for week 13. */
export const SQUAD: Player[] = [
  { number: 3, name: "Sydney Phiri" },
  { number: 4, name: "Nelson Mwila" },
  { number: 11, name: "Benard Kumwenda" },
  { number: 12, name: "Lameck Manda" },
  { number: 13, name: "Chanda Royd" },
  { number: 14, name: "Mathews Mashimikilo" },
  { number: 15, name: "Nicholas Phiri" },
  { number: 18, name: "Bradley Mweene" },
  { number: 19, name: "William Bwalya" },
  { number: 20, name: "Elias Kazangarare" },
  { number: 29, name: "Samson Ngoma" },
  { number: 30, name: "Andrew Mwape" },
  { number: 32, name: "George Ndhlovu", captain: true },
  { number: 34, name: "Joseph Zulu" },
  { number: 45, name: "Samson Banda" },
  { number: 47, name: "Chilufya Katongo" },
  { number: 54, name: "Bruce Kayuni" },
  { number: 70, name: "Erick Chomba" },
  { number: 74, name: "Victor Hamukandi" },
  { name: "Billy Balanganai Ntumba" },
];

/** The tabs of the team section. The academy has two teams. */
export const GROUPS = {
  men: { label: "Men", href: "/team", title: "Men’s team", intro: "The first team of Nkwazi Football Club." },
  queens: {
    label: "Queens",
    href: "/team/queens",
    title: "Nkwazi Queens",
    intro: "The women’s team of Nkwazi Football Club, backed by the Zambia Police Service.",
  },
  academy: {
    label: "Academy",
    href: "/team/academy",
    title: "The academy",
    intro: "Two under-19 teams: Young Nkwazi for boys and Young Nkwazi Queens for girls.",
  },
};

export type GroupId = keyof typeof GROUPS;
export type TeamId = "men" | "queens" | "young-nkwazi" | "young-nkwazi-queens";

type Team = {
  group: GroupId;
  name: string;
  /** Who plays in the team, where the name alone does not say. */
  who?: string;
  ageGroup?: string;
  /** While this is empty, the page shows cards that say "Player". */
  players: Player[];
  /** The page adds cards that say "Staff member" until there are four. */
  staff: StaffMember[];
};

export const TEAMS: Record<TeamId, Team> = {
  men: {
    group: "men",
    name: "Men’s team",
    players: SQUAD,
    // Named as head coach in news reports from February, August and October 2026.
    staff: [{ name: "Masauso Tembo", role: "Head coach" }],
  },
  queens: { group: "queens", name: "Nkwazi Queens", players: [], staff: [] },
  "young-nkwazi": { group: "academy", name: "Young Nkwazi", who: "Boys, under 19", ageGroup: "Under 19", players: [], staff: [] },
  "young-nkwazi-queens": {
    group: "academy",
    name: "Young Nkwazi Queens",
    who: "Girls, under 19",
    ageGroup: "Under 19",
    players: [],
    staff: [],
  },
};

/** Team sheets of the men's team by match id: starters in the order printed, then substitutes. */
export const LINE_UPS: Record<string, { starting: number[]; substitutes: string[] }> = {
  "green-buffaloes-home": {
    starting: [18, 20, 29, 32, 30, 11, 70, 14, 13, 4, 3],
    substitutes: [
      "Bruce Kayuni",
      "William Bwalya",
      "Chilufya Katongo",
      "Samson Banda",
      "Victor Hamukandi",
      "Lameck Manda",
      "Billy Balanganai Ntumba",
      "Joseph Zulu",
      "Nicholas Phiri",
    ],
  },
};
