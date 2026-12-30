import type { MetadataRoute } from "next";

import { SITE_URL } from "@/content/club";
import { MATCHES } from "@/content/matches";
import { NEWS } from "@/content/news";
import { GROUP_IDS, groupHref, playerHref, playersOf, staffHref, staffOf, TEAM_IDS } from "@/lib/people";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/matches", "/table", "/news", "/team", "/team/queens", "/team/academy", "/club"].map((path) => ({ url: `${SITE_URL}${path}` })),
    ...NEWS.map(({ slug, date }) => ({ url: `${SITE_URL}/news/${slug}`, lastModified: date })),
    ...MATCHES.map(({ id }) => ({ url: `${SITE_URL}/matches/${id}` })),
    ...GROUP_IDS.map((group) => ({ url: `${SITE_URL}${groupHref(group, "staff")}` })),
    ...TEAM_IDS.flatMap((team) => [
      ...playersOf(team).flatMap((player) => (player.placeholder ? [] : { url: `${SITE_URL}${playerHref(player)}` })),
      ...staffOf(team).flatMap((member) => (member.placeholder ? [] : { url: `${SITE_URL}${staffHref(member)}` })),
    ]),
  ];
}
