const TIME_ZONE = "Africa/Lusaka";

function format(date: Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, ...options }).format(date);
}

/** A day written as YYYY-MM-DD, at noon so that no time zone can move it. */
export function dayOf(date: string): Date {
  return new Date(`${date}T12:00:00+02:00`);
}

export const longDate = (date: Date) => format(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const shortDate = (date: Date) => format(date, { weekday: "short", day: "numeric", month: "short" });
export const plainDate = (date: Date) => format(date, { day: "numeric", month: "long", year: "numeric" });
export const dayNumber = (date: Date) => format(date, { day: "numeric" });
export const monthShort = (date: Date) => format(date, { month: "short" });
export const weekday = (date: Date) => format(date, { weekday: "short" });

export function isSameDay(a: Date, b: Date): boolean {
  const day = (date: Date) => format(date, { day: "2-digit", month: "2-digit", year: "numeric" });
  return day(a) === day(b);
}
