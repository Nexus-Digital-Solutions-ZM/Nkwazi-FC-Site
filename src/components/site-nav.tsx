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

/* White on the royal band on phones, royal on white from tablets up. */
const PILL =
  "poster block rounded-full py-2 transition-colors hover:bg-white/15 aria-[current=page]:bg-white aria-[current=page]:text-royal md:hover:bg-mist md:aria-[current=page]:bg-royal md:aria-[current=page]:text-white";

/** In the header: beside the crest on wide screens, on its own row under it on phones. */
export function SiteNav() {
  return (
    <nav aria-label="Main" className="-mx-5 w-[calc(100%+2.5rem)] bg-royal px-5 py-1.5 text-white border-t-4 border-leaf md:mx-0 md:w-auto md:border-t-0 md:bg-transparent md:p-0 md:text-royal">
      <ul className="-mx-2 flex flex-wrap items-center justify-between md:mx-0 md:flex-nowrap md:gap-1 lg:gap-2">
        <Links
          links={LINKS}
          className={`${PILL} grid min-h-11 place-items-center whitespace-nowrap px-1.5 text-[clamp(0.7rem,3.4vw,1rem)] md:px-2.5 md:text-lg lg:px-4 lg:text-xl`}
        />
      </ul>
    </nav>
  );
}
