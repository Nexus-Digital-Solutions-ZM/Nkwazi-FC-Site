import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";

import { TeamPage } from "@/components/team-page";
import { CLUB } from "@/content/club";
import { GROUPS } from "@/content/squad";
import { findGroup, GROUP_IDS } from "@/lib/people";

type Props = PageProps<"/team/[team]/staff">;

export function generateStaticParams() {
  return GROUP_IDS.map((team) => ({ team }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const group = findGroup((await params).team);
  if (!group) return {};
  const title = `${GROUPS[group].title} staff`;
  return { title, description: `${title} of ${CLUB.name}.` };
}

export default async function StaffPage({ params }: Props) {
  "use cache";
  cacheLife("hours");

  const group = findGroup((await params).team);
  if (!group) notFound();
  return <TeamPage group={group} view="staff" />;
}
