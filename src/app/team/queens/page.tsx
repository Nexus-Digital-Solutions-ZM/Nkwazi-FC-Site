import type { Metadata } from "next";

import { TeamPage } from "@/components/team-page";

export const metadata: Metadata = {
  title: "Nkwazi Queens",
  description: "Nkwazi Queens, the women’s team of Nkwazi Football Club.",
};

export default function QueensPage() {
  return <TeamPage group="queens" view="players" />;
}
