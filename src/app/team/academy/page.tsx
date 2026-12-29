import type { Metadata } from "next";

import { TeamPage } from "@/components/team-page";

export const metadata: Metadata = {
  title: "Academy",
  description: "Young Nkwazi and Young Nkwazi Queens, the under-19 teams of Nkwazi Football Club.",
};

export default function AcademyPage() {
  return <TeamPage group="academy" view="players" />;
}
