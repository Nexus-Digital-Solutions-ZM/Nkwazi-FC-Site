"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";

const LINKS = [
  { href: "/matches", label: "Matches" },
  { href: "/news", label: "News" },
  { href: "/team", label: "Team" },
  { href: "/club", label: "Club" },
];

type LinkListProps = { path?: string; onFollow?: () => void; className: string };

function LinkList({ path, onFollow, className }: LinkListProps) {
  return LINKS.map(({ href, label }) => {
    const current = path === href || path?.startsWith(`${href}/`);
    return (
      <li key={href}>
        <Link href={href} onClick={onFollow} aria-current={current ? "page" : undefined} className={className}>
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

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav aria-label="Main" onKeyDown={(event) => event.key === "Escape" && close()}>
      <ul className="hidden items-center gap-8 md:flex">
        <Links className="poster border-b-4 border-transparent py-2 text-xl hover:border-sky aria-[current=page]:border-leaf" />
      </ul>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="poster min-h-12 px-2 text-xl md:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>
      <ul
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-line bg-white px-5 pb-6 pt-2 shadow-lg md:hidden"
      >
        <Links
          onFollow={close}
          className="poster block border-b border-line py-4 text-3xl aria-[current=page]:text-leaf"
        />
      </ul>
    </nav>
  );
}
