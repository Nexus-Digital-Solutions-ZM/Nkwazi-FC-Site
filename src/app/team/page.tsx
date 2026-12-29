import type { Metadata } from "next";
import Link from "next/link";

import { TeamPage } from "@/components/team-page";

export const metadata: Metadata = {
  title: "Men’s team",
  description: "The Nkwazi Football Club players by shirt number.",
};

export default function MenPage() {
  return (
    <TeamPage group="men" view="players">
      <p className="mt-8 text-lg">
        These are the players on the team sheet for week 13.{" "}
        <Link href="/matches/green-buffaloes-home" className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-leaf">
          See who started against Green Buffaloes
        </Link>
      </p>
    </TeamPage>
  );
}
