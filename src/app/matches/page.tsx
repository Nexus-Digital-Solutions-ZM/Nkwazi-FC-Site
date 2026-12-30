import type { Metadata } from "next";
import { cacheLife } from "next/cache";

import { ButtonAnchor, PageHeader } from "@/components/brand";
import { MatchList } from "@/components/matches";
import { ProfileTabs } from "@/components/profile-tabs";
import { CLUB } from "@/content/club";
import { seasonCalendarUrl } from "@/lib/calendar";
import { played, upcoming } from "@/lib/matches";

export const metadata: Metadata = {
  title: "Matches and results",
  description: `Every Nkwazi match of the ${CLUB.season}, with results.`,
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
      <ProfileTabs
        name="matches"
        panels={{
          Fixtures: (
            <div className="max-w-3xl">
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
            </div>
          ),
          Results: (
            <div className="max-w-3xl">
              <MatchList matches={results} />
            </div>
          ),
        }}
      />
    </>
  );
}
