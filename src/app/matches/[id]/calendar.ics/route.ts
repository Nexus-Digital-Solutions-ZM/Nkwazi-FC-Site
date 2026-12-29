import { MATCHES } from "@/content/matches";
import { calendarResponse } from "@/lib/calendar";
import { findMatch } from "@/lib/matches";

export function generateStaticParams() {
  return MATCHES.map(({ id }) => ({ id }));
}

export async function GET(_request: Request, { params }: RouteContext<"/matches/[id]/calendar.ics">) {
  const match = findMatch((await params).id);
  if (!match) return new Response("Match not found", { status: 404 });
  return calendarResponse([match], `nkwazi-${match.id}`);
}
