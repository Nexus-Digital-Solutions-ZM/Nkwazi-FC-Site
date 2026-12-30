import Image from "next/image";
import Link from "next/link";

import { Crest } from "@/components/brand";
import { SiteNav } from "@/components/site-nav";
import { CLUB, CONTACT, SOCIAL } from "@/content/club";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 text-royal shadow-sm backdrop-blur-md md:border-t-4 md:border-t-leaf">
      <div className="shell flex flex-wrap items-center justify-between md:h-18 md:flex-nowrap">
        <Link href="/" className="flex h-16 items-center gap-3 md:h-auto">
          <Crest preload className="h-14 w-auto" />
          <span className="poster text-2xl">
            Nkwazi <span className="sr-only">Football Club, home page</span>
          </span>
        </Link>
        <SiteNav />
      </div>
      {/* Sky blue closes the menu underneath; green lines its top. */}
      <div aria-hidden="true" className="h-1 bg-sky" />
    </header>
  );
}

const FOOTER_GROUPS = [
  {
    title: "The season",
    links: [
      { href: "/matches", label: "Matches and results" },
      { href: "/table", label: "League table" },
      { href: "/news", label: "News" },
    ],
  },
  {
    title: "Teams",
    links: [
      { href: "/team", label: "Men’s team" },
      { href: "/team/queens", label: "Nkwazi Queens" },
      { href: "/team/academy", label: "Academy" },
    ],
  },
  { title: "Nkwazi", links: [{ href: "/club", label: "The club" }] },
];

export function SiteFooter() {
  const contacts = [
    CONTACT.phone && { label: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
    CONTACT.whatsapp && { label: "WhatsApp", href: `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}` },
    CONTACT.email && { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
    ...SOCIAL,
  ].filter((item) => !!item);

  return (
    <footer className="relative isolate overflow-hidden bg-navy pb-[env(safe-area-inset-bottom)] text-white">
      <Image
        src="/images/eagle-ink.webp"
        alt=""
        width={1000}
        height={791}
        sizes="(min-width: 768px) 560px, 380px"
        className="absolute -right-16 top-0 -z-10 w-96 opacity-15 md:right-0 md:w-140"
      />
      <div className="shell grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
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
        <nav aria-label="Footer" className="grid content-start gap-8 border-t border-white/20 pt-8 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:border-0 lg:pt-0">
          {FOOTER_GROUPS.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-2 text-sm font-semibold text-white/70">{title}</h2>
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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
