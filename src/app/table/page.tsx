import type { Metadata } from "next";

import { PageHeader } from "@/components/brand";
import { LeagueTable } from "@/components/matches";
import { CLUB } from "@/content/club";

export const metadata: Metadata = {
  title: "League table",
  description: `Where Nkwazi stand in the ${CLUB.competition}, ${CLUB.season}.`,
};

export default function TablePage() {
  return (
    <>
      <PageHeader solid="League" outline="table">
        <p>
          {CLUB.competition}, {CLUB.season}.
        </p>
      </PageHeader>
      <div className="shell py-10 md:py-20">
        <div className="max-w-4xl">
          <LeagueTable />
        </div>
      </div>
    </>
  );
}
