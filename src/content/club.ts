export const CLUB = {
  name: "Nkwazi Football Club",
  shortName: "Nkwazi",
  motto: "High Flying",
  founded: 1978,
  city: "Lusaka",
  competition: "MTN Super League",
  season: "2026 Transition Season",
  ground: { name: "Edwin Imboela Stadium", city: "Lusaka", capacity: 6000 },
};

/** The public address, without a trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

/**
 * Leave a value out until the club confirms it. The footer and the club page show only
 * what is filled in, so the site never says "to be confirmed".
 */
export const CONTACT: { email?: string; phone?: string; whatsapp?: string } = {};

export const SOCIAL: { label: string; href: string }[] = [];

/** A partner without a logo is shown by name. */
export type Partner = { name: string; logo?: { src: string; width: number; height: number } };

export const PARTNERS: Partner[] = [
  { name: "Zambia Police Service", logo: { src: "/images/partner-police.png", width: 336, height: 258 } },
  { name: "Mega Bakery", logo: { src: "/images/partner-mega.png", width: 411, height: 318 } },
  { name: "Jumbe Sports", logo: { src: "/images/partner-jumbe.png", width: 789, height: 264 } },
  { name: "Nexus Digital Solutions", logo: { src: "/images/partner-nexus-digital.png", width: 956, height: 202 } },
];
