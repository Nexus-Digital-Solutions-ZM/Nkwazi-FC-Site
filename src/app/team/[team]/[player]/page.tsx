import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";

import { playerDetail, PlayerPicture } from "@/components/people";
import { Facts, Media, ProfilePage, Value } from "@/components/profile";
import { CLUB } from "@/content/club";
import { TEAMS } from "@/content/squad";
import { dayOf, plainDate } from "@/lib/dates";
import { sides } from "@/lib/matches";
import { findPlayer, playersOf, TEAM_IDS, teamSheets, type PlayerProfile } from "@/lib/people";

type Props = PageProps<"/team/[team]/[player]">;

async function playerFrom(params: Props["params"]) {
  const { team, player } = await params;
  return findPlayer(team, player);
}

export function generateStaticParams() {
  return TEAM_IDS.flatMap((team) => playersOf(team).map(({ slug }) => ({ team, player: slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const player = await playerFrom(params);
  if (!player) return {};
  return {
    title: `${player.name}, ${TEAMS[player.team].name}`,
    description: `${player.name} of ${CLUB.name}: information, stats, photos and videos.`,
    ...(player.placeholder && { robots: { index: false } }),
  };
}

function Info({ player }: { player: PlayerProfile }) {
  const { team, number, position, dateOfBirth, nationality, heightCm, foot, joined, previousClub, about } = player;
  const { name, ageGroup } = TEAMS[team];
  return (
    <Facts
      about={about}
      facts={[
        ["Team", name],
        ["Shirt number", number],
        ["Position", position],
        ageGroup ? ["Age group", ageGroup] : ["Date of birth", dateOfBirth && plainDate(dayOf(dateOfBirth))],
        ["Nationality", nationality],
        ["Height", heightCm && `${heightCm} cm`],
        ["Preferred foot", foot],
        ["Joined the club", joined],
        ["Previous club", previousClub],
      ]}
    />
  );
}

function Stats({ player }: { player: PlayerProfile }) {
  const { stats = {}, position, team } = player;
  const figures: [string, number | undefined][] = [
    ["Appearances", stats.appearances],
    ["Starts", stats.starts],
    ["Minutes", stats.minutes],
    position === "Goalkeeper" ? ["Clean sheets", stats.cleanSheets] : ["Goals", stats.goals],
    ["Assists", stats.assists],
    ["Yellow cards", stats.yellowCards],
    ["Red cards", stats.redCards],
  ];
  const sheets = teamSheets(player);
  return (
    <>
      <h2 className="text-xl font-bold">{team === "men" ? CLUB.season : "This season"}</h2>
      <dl className="mt-5 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4 lg:grid-cols-7">
        {figures.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse justify-end gap-2 bg-white p-5 first:col-span-2 lg:first:col-span-1">
            <dt className="text-quiet">{label}</dt>
            <dd className="poster tabular text-5xl text-royal">
              <Value>{value}</Value>
            </dd>
          </div>
        ))}
      </dl>
      {sheets.length > 0 && (
        <section className="mt-12 max-w-2xl">
          <h2 className="text-xl font-bold">Team sheets</h2>
          <ul className="mt-4 border-t-4 border-royal">
            {sheets.map(({ match, started }) => (
              <li key={match.id} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-line py-4 text-lg">
                <Link href={`/matches/${match.id}`} className="font-bold underline decoration-2 underline-offset-4 hover:decoration-leaf">
                  {sides(match).home} v {sides(match).away}
                </Link>
                <span>{started ? "Starting eleven" : "Substitute"}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default async function PlayerPage({ params }: Props) {
  "use cache";
  cacheLife("hours");

  const player = await playerFrom(params);
  if (!player) notFound();

  return (
    <ProfilePage
      person={player}
      view="players"
      number={player.number}
      detail={playerDetail(player)}
      picture={<PlayerPicture person={player} sizes="(min-width: 1024px) 384px, 256px" />}
      panels={{ Info: <Info player={player} />, Stats: <Stats player={player} />, Media: <Media person={player} /> }}
    />
  );
}
