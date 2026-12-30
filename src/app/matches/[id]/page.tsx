import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonAnchor, Sash, Strokes } from "@/components/brand";
import { Countdown } from "@/components/countdown";
import { MatchList } from "@/components/matches";
import { shareUrl } from "@/components/next-match";
import { CLUB, SITE_URL } from "@/content/club";
import { MATCHES, type Match } from "@/content/matches";
import { NEWS } from "@/content/news";
import { LINE_UPS, SQUAD } from "@/content/squad";
import { longDate, plainDate } from "@/lib/dates";
import { findMatch, isPlayed, isUnderWay, kickOff, otherMeeting, sides } from "@/lib/matches";
import { playerHref, slugOf } from "@/lib/people";

export function generateStaticParams() {
  return MATCHES.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/matches/[id]">): Promise<Metadata> {
  const match = findMatch((await params).id);
  if (!match) return {};
  const { home, away, score } = sides(match);
  return {
    title: score ? `${home} ${score} ${away}` : `${home} v ${away}`,
    description: `${CLUB.competition} week ${match.week}, ${plainDate(kickOff(match))}${match.venue ? `, ${match.venue}` : ""}.`,
  };
}

/** Tells search engines the date and place, so that the match can show in results. */
function EventData({ match }: { match: Match }) {
  const { home, away } = sides(match);
  const data = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: `${home} v ${away}`,
    startDate: kickOff(match).toISOString(),
    url: `${SITE_URL}/matches/${match.id}`,
    homeTeam: { "@type": "SportsTeam", name: home },
    awayTeam: { "@type": "SportsTeam", name: away },
    ...(match.venue && { location: { "@type": "Place", name: match.venue, address: match.venue } }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function PlayerLink({ name }: { name: string }) {
  return (
    <Link href={playerHref({ team: "men", slug: slugOf(name) })} className="inline-block py-1 underline decoration-line decoration-2 underline-offset-4 hover:decoration-leaf">
      {name}
    </Link>
  );
}

function LineUp({ id }: { id: string }) {
  const lineUp = LINE_UPS[id];
  if (!lineUp) return null;
  return (
    <section>
      <h2 className="poster mb-5 text-3xl text-royal">Nkwazi line-up</h2>
      <ol className="border-t-4 border-royal">
        {lineUp.starting.map((number) => {
          const player = SQUAD.find((candidate) => candidate.number === number);
          return (
            <li key={number} className="flex items-center gap-4 border-b border-line py-1.5">
              <span className="poster tabular w-10 text-2xl text-royal">{number}</span>
              <span className="text-lg font-semibold">
                {player && <PlayerLink name={player.name} />}
                {player?.captain && " (captain)"}
              </span>
            </li>
          );
        })}
      </ol>
      <h3 className="mt-8 text-lg font-bold">Substitutes</h3>
      <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
        {lineUp.substitutes.map((name) => (
          <li key={name} className="py-0.5">
            <PlayerLink name={name} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Scoreboard({ match, now }: { match: Match; now: Date }) {
  const start = kickOff(match);
  const { home, away, score } = sides(match);
  const over = isPlayed(match, now);

  return (
    <header className="relative isolate overflow-hidden bg-royal text-white">
      <Strokes />
      <Sash className="absolute inset-y-0 right-[4%] -z-10 hidden w-36 origin-bottom -skew-x-[18deg] lg:flex" />
      <Image
        src="/images/eagle-ink.webp"
        alt=""
        width={1000}
        height={791}
        sizes="720px"
        className="absolute -top-2 right-[5%] -z-10 hidden h-full w-auto max-w-none opacity-20 lg:block"
      />
      <div className="shell py-12 md:py-16">
        <p className="text-lg font-semibold text-white/90">
          {CLUB.competition}, week {match.week}
        </p>
        <h1 className="poster mt-4 text-4xl sm:text-5xl md:text-6xl">
          <span className="block">{home}</span>
          <span className="outlined my-2 block text-6xl md:text-8xl">{score ?? "v"}</span>
          <span className="block">{away}</span>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-white/90">
          {longDate(start)}
          {match.time && `, ${match.time}`}
          {match.provisional && " (provisional)"}
          <br />
          {match.venue ?? (match.home ? "Home" : "Away")}
        </p>
        {over && !score && <p className="mt-6 text-lg font-bold">Full time. The result will be posted here.</p>}
        {isUnderWay(match, now) && <p className="poster mt-6 text-3xl">Under way now</p>}
        {now < start && (
          <div className="mt-7">
            <Countdown to={start.toISOString()} />
          </div>
        )}
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
          {!over && match.ticketUrl && (
            <ButtonAnchor look="light" href={match.ticketUrl}>
              Get tickets
            </ButtonAnchor>
          )}
          {!over && (
            <ButtonAnchor look={match.ticketUrl ? "outline" : "light"} href={`/matches/${match.id}/calendar.ics`}>
              Add to calendar
            </ButtonAnchor>
          )}
          <ButtonAnchor look="outline" href={shareUrl(match)} target="_blank" rel="noopener">
            Share on WhatsApp
          </ButtonAnchor>
        </div>
      </div>
    </header>
  );
}

export default async function MatchPage({ params }: PageProps<"/matches/[id]">) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });

  const match = findMatch((await params).id);
  if (!match) notFound();

  const other = otherMeeting(match);
  const stories = NEWS.filter((article) => article.matchId === match.id);

  return (
    <>
      <EventData match={match} />
      <Scoreboard match={match} now={new Date()} />
      <div className="shell grid gap-14 py-14 md:py-20 lg:grid-cols-2">
        <LineUp id={match.id} />
        <div className={LINE_UPS[match.id] ? "space-y-12" : "contents"}>
          {stories.map((article) => (
            <section key={article.slug}>
              <h2 className="text-2xl font-bold">
                <Link href={`/news/${article.slug}`} className="text-royal underline decoration-2 underline-offset-4 hover:decoration-leaf">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-[60ch] text-lg">{article.summary}</p>
            </section>
          ))}
          {other && (
            <section>
              <h2 className="poster mb-5 text-3xl text-royal">{kickOff(other) < kickOff(match) ? "Earlier this season" : "They meet again"}</h2>
              <MatchList matches={[other]} />
            </section>
          )}
          <Link href="/matches" className="inline-block justify-self-start font-semibold underline decoration-2 underline-offset-4 hover:decoration-leaf">
            All matches
          </Link>
        </div>
      </div>
    </>
  );
}
