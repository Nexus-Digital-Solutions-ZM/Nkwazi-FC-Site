import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

import { ButtonAnchor, ButtonLink, Sash, SectionTitle } from "@/components/brand";
import { LeagueTable, MatchList, OutcomeBadge } from "@/components/matches";
import { FlightPath } from "@/components/flight-path";
import { KitRoom } from "@/components/kit-room";
import { MATCHES } from "@/content/matches";
import { ArticleRow, LeadArticle } from "@/components/news";
import { NextMatchPoster } from "@/components/next-match";
import { PARTNERS } from "@/content/club";
import { NEWS } from "@/content/news";
import { SQUAD } from "@/content/squad";
import { TABLE, TABLE_NAME } from "@/content/table";
import { seasonCalendarUrl } from "@/lib/calendar";
import { shortDate } from "@/lib/dates";
import { form, kickOff, outcome, played, sides, upcoming } from "@/lib/matches";
import { playerHref, slugOf } from "@/lib/people";

const ordinal = (position: number) => `${position}${["th", "st", "nd", "rd"][position] ?? "th"}`;

function SeasonFacts({ now }: { now: Date }) {
  const last = played(now).find((match) => match.score);
  const recent = form(now);
  const position = TABLE.findIndex((row) => row.team === "Nkwazi") + 1;
  if (!last) return null;
  const { home, away, score } = sides(last);
  const block = "py-6 md:px-8 md:first:pl-0 md:last:pr-0";

  return (
    <section aria-label="The season so far" className="border-b border-line">
      <div className="shell grid divide-y divide-line md:grid-cols-[1.5fr_1fr_1fr] md:divide-x md:divide-y-0">
        <Link href={`/matches/${last.id}`} className={`${block} group`}>
          <span className="block font-semibold text-quiet">Last result, {shortDate(kickOff(last))}</span>
          <span className="mt-2 flex flex-wrap items-baseline gap-x-3 text-xl font-bold group-hover:underline">
            {home} <span className="poster tabular text-3xl text-royal">{score}</span> {away}
          </span>
        </Link>
        <div className={block}>
          <p className="font-semibold text-quiet">Last {recent.length}, latest on the right</p>
          <p className="mt-2 flex gap-1.5">
            {recent.map(({ match, result }) => (
              <OutcomeBadge key={match.id} result={result} />
            ))}
          </p>
        </div>
        <Link href="/table" className={`${block} group`}>
          <span className="block font-semibold text-quiet">League position</span>
          <span className="mt-2 flex items-baseline gap-3 text-xl font-bold group-hover:underline">
            <span className="poster text-3xl text-royal">{ordinal(position)}</span> in {TABLE_NAME}
          </span>
        </Link>
      </div>
    </section>
  );
}

/** Every league match in date order, with the running points total once it has a result. */
function flightLegs(now: Date) {
  let total = 0;
  return MATCHES.map((match) => {
    const { home, away, score } = sides(match);
    const result = outcome(match);
    const counted = result && kickOff(match) <= now;
    if (counted) total += result === "W" ? 3 : result === "D" ? 1 : 0;
    return {
      id: match.id,
      date: shortDate(kickOff(match)),
      label: `${home} ${score ?? "v"} ${away}`,
      total: counted ? total : undefined,
      outcome: result ?? undefined,
    };
  });
}

function FlightSection({ now }: { now: Date }) {
  return (
    <section className="bg-royal text-white">
      <div className="shell py-12 md:py-24">
        <SectionTitle solid="High" outline="flying" className="text-white" />
        <p className="mb-8 max-w-[52ch] text-lg text-white/90">
          Our league season, match by match. The line climbs with every point. Tap a match to fly there.
        </p>
        <FlightPath legs={flightLegs(now)} />
      </div>
    </section>
  );
}

function SquadBand() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div className="absolute inset-y-0 right-0 hidden w-[34%] origin-bottom -skew-x-[18deg] overflow-hidden lg:block">
        <div className="absolute inset-0 origin-bottom skew-x-[18deg]">
          <Image
            src="/images/player-11.jpg"
            alt="Nkwazi’s number 11 looks for a pass in front of the crowd"
            fill
            sizes="40vw"
            className="object-cover object-[50%_10%]"
          />
        </div>
      </div>
      <Sash className="absolute inset-y-0 right-[34%] hidden w-20 origin-bottom -skew-x-[18deg] lg:flex" />
      <div className="shell py-12 md:py-24">
        <div className="lg:w-[52%]">
          <SectionTitle solid="The" outline="squad" className="text-white" />
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
            {SQUAD.filter((player) => player.number).slice(0, 12).map(({ name, number }) => (
              <li key={name} className="border-b border-white/20">
                <Link href={playerHref({ team: "men", slug: slugOf(name) })} className="flex items-center gap-3 py-3 hover:underline hover:underline-offset-4">
                  <span className="poster tabular w-9 shrink-0 text-2xl text-sky">{number}</span>
                  <span className="font-semibold leading-tight">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink look="light" href="/team" className="mt-8">
            See the full squad
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section aria-labelledby="partners" className="border-t border-line">
      <div className="shell flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <h2 id="partners" className="text-xl font-bold">
          Proudly backed by
        </h2>
        <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
          {PARTNERS.map(({ name, logo }) => (
            <li key={name}>
              {logo ? (
                <Image {...logo} alt={name} sizes="340px" className="h-16 w-auto max-w-full object-contain md:h-18" />
              ) : (
                <span className="block max-w-40 text-xl font-bold leading-tight">{name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default async function HomePage() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });

  const now = new Date();
  const [next, ...later] = upcoming(now);
  const [lead, ...others] = NEWS;

  return (
    <>
      <NextMatchPoster match={next} now={now} />

      <section className="shell py-12 md:py-24">
        <SectionTitle solid="Latest" outline="news" link={{ href: "/news", label: "All news" }} />
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <LeadArticle article={lead} />
          <div>
            {others.slice(0, 3).map((article) => (
              <ArticleRow key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-line">
        <SeasonFacts now={now} />
      </div>

      <FlightSection now={now} />

      <section className="bg-mist">
        <div className="shell grid gap-12 py-12 md:py-24 lg:grid-cols-2 lg:gap-16">
          {later.length > 0 && (
            <div>
              <SectionTitle solid="Coming" outline="up" link={{ href: "/matches", label: "All matches" }} />
              <MatchList matches={later.slice(0, 4)} />
              <ButtonAnchor look="royal" href={seasonCalendarUrl} className="mt-6">
                Add every match to your calendar
              </ButtonAnchor>
            </div>
          )}
          <div>
            <SectionTitle solid="League" outline="table" link={{ href: "/table", label: "Full table" }} />
            <LeagueTable />
          </div>
        </div>
      </section>

      <SquadBand />
      <KitRoom />
      <Partners />
    </>
  );
}
