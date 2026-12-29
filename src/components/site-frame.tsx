import Image from "next/image";
import Link from "next/link";

import { Crest } from "@/components/brand";
import { SiteNav } from "@/components/site-nav";
import { CLUB, CONTACT, SOCIAL } from "@/content/club";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white text-royal">
      <div className="shell flex h-18 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Crest preload className="h-14 w-auto" />
          <span className="poster text-2xl">
            Nkwazi <span className="sr-only">Football Club, home page</span>
          </span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}

const FOOTER_LINKS = [
  { href: "/matches", label: "Matches and results" },
  { href: "/matches#table", label: "League table" },
  { href: "/news", label: "News" },
  { href: "/team", label: "Men’s team" },
  { href: "/team/queens", label: "Nkwazi Queens" },
  { href: "/team/academy", label: "Academy" },
  { href: "/club", label: "The club" },
];

export function SiteFooter() {
  const contacts = [
    CONTACT.phone && { label: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
    CONTACT.whatsapp && { label: "WhatsApp", href: `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}` },
    CONTACT.email && { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
    ...SOCIAL,
  ].filter((item) => !!item);

  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">
      <Image
        src="/images/eagle-ink.webp"
        alt=""
        width={1000}
        height={791}
        sizes="(min-width: 768px) 560px, 380px"
        className="absolute -right-16 top-0 -z-10 w-96 opacity-15 md:right-0 md:w-140"
      />
      <div className="shell grid gap-10 py-14 md:grid-cols-[1fr_auto] md:gap-24 md:pr-[38%]">
        <div>
          <Crest className="h-24 w-auto" />
          <p className="poster mt-5 text-3xl">{CLUB.name}</p>
          <p className="mt-2 text-white/80">
            {CLUB.ground.name}, {CLUB.ground.city}
          </p>
          {contacts.length > 0 && (
            <ul className="mt-5 space-y-2">
              {contacts.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="underline underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-1">
            {FOOTER_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1.5 font-semibold hover:underline hover:underline-offset-4">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/20">
        <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1 py-5 text-white/90">
          <p>© {CLUB.name}. All rights reserved.</p>
          <p>Built and maintained by Nexus Digital Solutions</p>
        </div>
      </div>
    </footer>
  );
}
