import { NextResponse, type NextRequest } from "next/server";

import { NEWS } from "@/content/news";
import { findMatch } from "@/lib/matches";
import { findGroup, findPlayer, findStaff } from "@/lib/people";

function exists(pathname: string): boolean {
  const [, section, id, person, member] = pathname.split("/");
  if (section === "matches") return id === "calendar.ics" || findMatch(id) !== undefined;
  if (section === "news") return NEWS.some((article) => article.slug === id);
  if (person !== "staff") return findPlayer(id, person) !== undefined;
  return (member ? findStaff(id, member) : findGroup(id)) !== undefined;
}

/**
 * Pages start streaming before they know whether the address is real, so an unknown match,
 * article or person would answer 200. Sending it to an address with no page gives a true 404.
 */
export function proxy(request: NextRequest) {
  return exists(request.nextUrl.pathname) ? NextResponse.next() : NextResponse.rewrite(new URL("/404", request.url));
}

export const config = { matcher: ["/matches/:id", "/news/:slug", "/team/:team/:person", "/team/:team/staff/:member"] };
