"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/matches", label: "Matches" },
  { href: "/table", label: "Table" },
  { href: "/team", label: "Team" },
  { href: "/news", label: "News" },
  { href: "/club", label: "Club" },
];
const CLUB_LINK = LINKS.slice(5);
const TAB_LINKS = LINKS.slice(0, 5);

type LinkListProps = { links: typeof LINKS; path?: string; className: string };

function LinkList({ links, path, className }: LinkListProps) {
  return links.map(({ href, label }) => {
    const current = path === href || path?.startsWith(`${href}/`);
    return (
      <li key={href}>
        <Link href={href} aria-current={current ? "page" : undefined} className={className}>
          {label}
        </Link>
      </li>
    );
  });
}

function LinksForPath(props: Omit<LinkListProps, "path">) {
  return <LinkList {...props} path={usePathname()} />;
}

/** The links are complete before the address is known; only the current-page mark waits for it. */
function Links(props: Omit<LinkListProps, "path">) {
  return (
    <Suspense fallback={<LinkList {...props} />}>
      <LinksForPath {...props} />
    </Suspense>
  );
}

const PILL = "poster block rounded-full py-2 transition-colors hover:bg-mist aria-[current=page]:bg-royal aria-[current=page]:text-white";

/** In the header: every section on wide screens, and on phones the one the bottom bar leaves out. */
export function SiteNav() {
  return (
    <nav aria-label="Main">
      <ul className="hidden items-center gap-1 md:flex lg:gap-2">
        <Links links={LINKS} className={`${PILL} px-2.5 text-lg lg:px-4 lg:text-xl`} />
      </ul>
      <ul className="md:hidden">
        <Links links={CLUB_LINK} className={`${PILL} border-2 border-royal px-5 text-lg`} />
      </ul>
    </nav>
  );
}

/** Phones: the main sections stay within reach of a thumb. */
export function TabBar() {
  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] text-royal md:hidden">
      <ul className="grid grid-cols-5 gap-1 px-1 py-2">
        <Links links={TAB_LINKS} className={`${PILL} grid min-h-11 place-items-center whitespace-nowrap text-[clamp(0.7rem,3.5vw,1rem)]`} />
      </ul>
    </nav>
  );
}
