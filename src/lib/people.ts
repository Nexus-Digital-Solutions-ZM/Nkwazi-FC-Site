import { MATCHES } from "@/content/matches";
import { GROUPS, LINE_UPS, TEAMS, type GroupId, type Player, type StaffMember, type TeamId } from "@/content/squad";

/** A player or staff member with an address of their own. */
type Listed = { team: TeamId; slug: string; placeholder: boolean };
export type PlayerProfile = Player & Listed;
export type StaffProfile = StaffMember & Listed;
export type View = "players" | "staff";

const PLAYER_CARDS = 11;
const STAFF_CARDS = 4;

export const GROUP_IDS = Object.keys(GROUPS) as GroupId[];
export const TEAM_IDS = Object.keys(TEAMS) as TeamId[];

export const slugOf = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function list<T extends { name: string }>(team: TeamId, people: T[], blanks: number, blankName: string) {
  return [
    ...people.map((person) => ({ ...person, team, slug: slugOf(person.name), placeholder: false })),
    ...Array.from({ length: Math.max(0, blanks) }, (_, index) => ({
      name: blankName,
      team,
      slug: `${slugOf(blankName)}-${index + 1}`,
      placeholder: true,
    })),
  ];
}

/** The players of a team, or eleven placeholders until the club has named them. */
export function playersOf(team: TeamId): PlayerProfile[] {
  const { players } = TEAMS[team];
  return list(team, players, players.length > 0 ? 0 : PLAYER_CARDS, "Player");
}

/** The staff of a team, made up to four with placeholders. */
export function staffOf(team: TeamId): StaffProfile[] {
  const { staff } = TEAMS[team];
  return list(team, staff, STAFF_CARDS - staff.length, "Staff member");
}

const teamFrom = (id: string) => TEAM_IDS.find((team) => team === id);

export function findPlayer(id: string, slug: string): PlayerProfile | undefined {
  const team = teamFrom(id);
  return team && playersOf(team).find((player) => player.slug === slug);
}

export function findStaff(id: string, slug: string): StaffProfile | undefined {
  const team = teamFrom(id);
  return team && staffOf(team).find((member) => member.slug === slug);
}

export const findGroup = (id: string) => GROUP_IDS.find((group) => group === id);
export const teamsIn = (group: GroupId) => TEAM_IDS.filter((team) => TEAMS[team].group === group);

export const playerHref = ({ team, slug }: Pick<Listed, "team" | "slug">) => `/team/${team}/${slug}`;
export const staffHref = ({ team, slug }: Pick<Listed, "team" | "slug">) => `/team/${team}/staff/${slug}`;
export const groupHref = (group: GroupId, view: View) => (view === "staff" ? `/team/${group}/staff` : GROUPS[group].href);

/** "Young Nkwazi Queens" becomes "Young Nkwazi" and "Queens": the last word is drawn as an outline. */
export function splitName(name: string): [string, string] {
  const at = name.lastIndexOf(" ");
  return at < 0 ? [name, ""] : [name.slice(0, at), name.slice(at + 1)];
}

/** The matches whose team sheet names this player, latest first. */
export function teamSheets({ team, name, number }: PlayerProfile) {
  if (team !== "men") return [];
  return MATCHES.flatMap((match) => {
    const lineUp = LINE_UPS[match.id];
    const started = number !== undefined && lineUp?.starting.includes(number);
    return started || lineUp?.substitutes.includes(name) ? [{ match, started: Boolean(started) }] : [];
  }).reverse();
}
