import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Strokes } from "@/components/brand";
import { ProfileTabs } from "@/components/profile-tabs";
import { TEAMS } from "@/content/squad";
import { groupHref, splitName, type PlayerProfile, type StaffProfile, type View } from "@/lib/people";

type ProfileProps = {
  person: PlayerProfile | StaffProfile;
  view: View;
  detail?: string;
  number?: number;
  picture: ReactNode;
  panels: Record<string, ReactNode>;
};

/** The name, picture and tabs of one player or staff member. */
export function ProfilePage({ person: { name, team }, view, detail, number, picture, panels }: ProfileProps) {
  const [first, last] = splitName(name);
  const { group, name: teamName } = TEAMS[team];
  return (
    <>
      <header className="relative isolate overflow-hidden bg-royal text-white">
        <Strokes />
        <div className="shell grid items-center gap-x-10 gap-y-4 py-8 md:grid-cols-[1fr_16rem] md:py-10 lg:grid-cols-[1fr_24rem]">
          <div>
            <Link
              href={groupHref(group, view) + (team === group ? "" : `#${team}`)}
              className="inline-block py-1 font-semibold underline decoration-2 underline-offset-4 hover:decoration-leaf"
            >
              {teamName}
              {view === "staff" && " staff"}
            </Link>
            <h1 className="poster mt-4 text-[min(3rem,12vw)] wrap-anywhere lg:text-7xl">
              <span className="block">{first}</span>
              {last && <span className="outlined block">{last}</span>}
            </h1>
            <p className="mt-5 flex items-center gap-4 text-lg font-bold">
              {number && <span className="poster tabular bg-white px-3 py-2 text-3xl text-royal">{number}</span>}
              {detail}
            </p>
          </div>
          <div className="group mx-auto w-64 md:w-full">{picture}</div>
        </div>
      </header>
      <ProfileTabs name={name} panels={panels} />
    </>
  );
}

/** A dash stands for anything the club has not given yet. */
export function Value({ children }: { children: ReactNode }) {
  if (children !== undefined && children !== "") return children;
  return (
    <>
      <span aria-hidden className="font-sans font-normal not-italic text-quiet">
        –
      </span>
      <span className="sr-only">Not added yet</span>
    </>
  );
}

export function Facts({ about, facts }: { about?: string; facts: [string, ReactNode][] }) {
  return (
    <>
      {about && <p className="mb-8 max-w-[60ch] text-lg leading-relaxed">{about}</p>}
      <dl className="grid gap-x-14 md:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-b border-line py-4 text-lg">
            <dt className="text-quiet">{label}</dt>
            <dd className="text-right font-bold">
              <Value>{value}</Value>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function Media({ person: { photos = [], videos = [] } }: { person: PlayerProfile | StaffProfile }) {
  if (photos.length + videos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 bg-mist px-6 py-14 text-center">
        <Image src="/images/crest.png" alt="" width={410} height={398} sizes="112px" className="h-20 w-auto" />
        <p className="text-lg">The club will add photos and videos here.</p>
      </div>
    );
  }
  return (
    <>
      {photos.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {photos.map(({ src, alt }) => (
            <li key={src} className="relative aspect-square bg-mist">
              <Image src={src} alt={alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover object-top" />
            </li>
          ))}
        </ul>
      )}
      {videos.length > 0 && (
        <ul className="mt-8 max-w-2xl border-t-4 border-royal">
          {videos.map(({ title, href }) => (
            <li key={href} className="border-b border-line py-4 text-lg">
              <a href={href} target="_blank" rel="noopener" className="font-bold underline decoration-2 underline-offset-4 hover:decoration-leaf">
                {title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
