import Image from "next/image";

import { ButtonAnchor, ButtonLink, PosterTitle, Sash, Strokes } from "@/components/brand";
import { Countdown } from "@/components/countdown";
import { CLUB, SITE_URL } from "@/content/club";
import type { Match } from "@/content/matches";
import { isSameDay, longDate } from "@/lib/dates";
import { isUnderWay, kickOff, sides } from "@/lib/matches";

export function shareUrl(match: Match): string {
  const { home, away, score } = sides(match);
  const text = score
    ? `${home} ${score} ${away}`
    : `${home} v ${away}, ${longDate(kickOff(match))}, ${match.time}${match.venue ? ` at ${match.venue}` : ""}. High Flying!`;
  return `https://wa.me/?text=${encodeURIComponent(`${text} ${SITE_URL}/matches/${match.id}`)}`;
}

function MatchDetails({ match, now }: { match: Match; now: Date }) {
  const start = kickOff(match);
  const { home, away } = sides(match);
  const today = isSameDay(start, now);

  return (
    <>
      <h1>
        <span className="poster block text-[clamp(4rem,17vw,6.5rem)] lg:text-[clamp(5rem,7.5vw,7.25rem)] [&>span]:block">
          <PosterTitle solid={today ? "Match" : "Next"} outline={today ? "day" : "match"} />
        </span>
        <span className="mt-4 block text-3xl font-bold leading-tight md:text-4xl">
          {home} v {away}
        </span>
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-white/90">
        {longDate(start)}, {match.time}
        {match.provisional && " (provisional)"}
        <br />
        {match.venue ?? (match.home ? "Home" : "Away")}
        <br />
        {CLUB.competition}, week {match.week}
      </p>
      <div className="mt-7">
        {isUnderWay(match, now) ? (
          <p className="poster text-3xl">Under way now</p>
        ) : (
          <Countdown to={start.toISOString()} />
        )}
      </div>
      <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
        {match.ticketUrl && (
          <ButtonAnchor look="light" href={match.ticketUrl}>
            Get tickets
          </ButtonAnchor>
        )}
        <ButtonAnchor look={match.ticketUrl ? "outline" : "light"} href={`/matches/${match.id}/calendar.ics`}>
          Add to calendar
        </ButtonAnchor>
        <ButtonAnchor look="outline" href={shareUrl(match)} target="_blank" rel="noopener">
          Share on WhatsApp
        </ButtonAnchor>
      </div>
    </>
  );
}

function BetweenSeasons() {
  return (
    <>
      <h1 className="poster text-[clamp(3.25rem,13.5vw,5rem)] lg:text-[clamp(4.5rem,6.6vw,6.25rem)]">
        <PosterTitle solid="High" outline="flying" />
      </h1>
      <p className="mt-5 text-lg text-white/90">The next fixtures appear here as soon as they are announced.</p>
      <div className="mt-8">
        <ButtonLink look="light" href="/matches">
          See the results
        </ButtonLink>
      </div>
    </>
  );
}

/** The top of the home page: a match poster that keeps itself up to date. */
export function NextMatchPoster({ match, now }: { match?: Match; now: Date }) {
  return (
    <section className="relative isolate overflow-hidden bg-royal text-white">
      <Strokes />
      <div className="relative h-[clamp(17rem,110vw,32rem)] overflow-hidden max-lg:landscape:h-[75svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[52%] lg:origin-bottom lg:-skew-x-[18deg]">
        <div className="absolute inset-0 lg:origin-bottom lg:skew-x-[18deg]">
          <Image
            src="/images/player-45.jpg"
            alt="A Nkwazi player in the blue home shirt keeps his eye on the ball"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-[50%_18%] lg:object-[40%_20%]"
          />
        </div>
        {/* Phones and tablets: the photo fades into the blue so the fixture can sit on it. */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-royal via-royal/70 to-transparent lg:hidden" />
      </div>
      <Sash className="sash-drop absolute inset-y-0 right-[52%] z-10 hidden w-16 origin-bottom -skew-x-[18deg] lg:flex xl:w-32" />
      <div className="shell relative z-10 -mt-28 pb-10 lg:mt-0 lg:flex lg:min-h-[42rem] lg:items-center lg:py-14">
        <div className="lg:w-[25rem] lg:shrink-0 xl:w-[30rem]">
          {match ? <MatchDetails match={match} now={now} /> : <BetweenSeasons />}
        </div>
      </div>
    </section>
  );
}
