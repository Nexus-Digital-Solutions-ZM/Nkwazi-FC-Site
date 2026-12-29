import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";

import { StaffPicture } from "@/components/people";
import { Facts, Media, ProfilePage } from "@/components/profile";
import { CLUB } from "@/content/club";
import { TEAMS } from "@/content/squad";
import { findStaff, staffOf, TEAM_IDS } from "@/lib/people";

type Props = PageProps<"/team/[team]/staff/[member]">;

async function memberFrom(params: Props["params"]) {
  const { team, member } = await params;
  return findStaff(team, member);
}

export function generateStaticParams() {
  return TEAM_IDS.flatMap((team) => staffOf(team).map(({ slug }) => ({ team, member: slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = await memberFrom(params);
  if (!member) return {};
  return {
    title: `${member.name}, ${member.role ?? `${TEAMS[member.team].name} staff`}`,
    description: `${member.name} of ${CLUB.name}: information, photos and videos.`,
    ...(member.placeholder && { robots: { index: false } }),
  };
}

export default async function StaffMemberPage({ params }: Props) {
  "use cache";
  cacheLife("hours");

  const member = await memberFrom(params);
  if (!member) notFound();
  const { team, role, about, nationality, qualifications, joined, previousClub } = member;

  return (
    <ProfilePage
      person={member}
      view="staff"
      detail={role}
      picture={<StaffPicture person={member} sizes="(min-width: 1024px) 384px, 256px" />}
      panels={{
        Info: (
          <Facts
            about={about}
            facts={[
              ["Role", role],
              ["Team", TEAMS[team].name],
              ["Nationality", nationality],
              ["Qualifications", qualifications],
              ["Joined the club", joined],
              ["Previous club", previousClub],
            ]}
          />
        ),
        Media: <Media person={member} />,
      }}
    />
  );
}
