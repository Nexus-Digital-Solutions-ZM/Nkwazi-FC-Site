import { MATCHES } from "@/content/matches";
import { calendarResponse } from "@/lib/calendar";

export async function GET() {
  return calendarResponse(MATCHES, "nkwazi-matches");
}
