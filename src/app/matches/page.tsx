import type { Metadata } from "next";
import { cacheLife } from "next/cache";

import { ButtonAnchor, PageHeader, SectionTitle } from "@/components/brand";
import { LeagueTable, MatchList } from "@/components/matches";
import { CLUB } from "@/content/club";
import { seasonCalendarUrl } from "@/lib/calendar";
import { played, upcoming } from "@/lib/matches";

export const metadata: Metadata = {
  title: "Matches, results and league table",
  description: `Every Nkwazi match of the ${CLUB.season}, with results and the league table.`,
};

export default async function MatchesPage() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });

  const now = new Date();
  const fixtures = upcoming(now);
  const results = played(now);

  return (
    <>
      <PageHeader solid="Every" outline="match">
        <p>
          {CLUB.competition}, {CLUB.season}. All times are in Zambia.
        </p>
      </PageHeader>
      <div className="shell grid gap-16 py-14 md:py-20 lg:grid-cols-2">
        <div className="space-y-16">
          <section>
            <SectionTitle solid="To" outline="come" />
            {fixtures.length > 0 ? (
              <>
                <MatchList matches={fixtures} />
                {fixtures.some((match) => match.provisional) && (
                  <p className="mt-4 text-quiet">Provisional dates can still move. Check back before you travel.</p>
                )}
                <ButtonAnchor look="royal" href={seasonCalendarUrl} className="mt-6">
                  Add every match to your calendar
                </ButtonAnchor>
              </>
            ) : (
              <p className="text-lg">The next fixtures appear here as soon as they are announced.</p>
            )}
          </section>
          <section id="table">
            <SectionTitle solid="League" outline="table" />
            <LeagueTable />
          </section>
        </div>
        <section id="results">
          <SectionTitle solid="The" outline="results" />
          <MatchList matches={results} />
        </section>
      </div>
    </>
  );
}
