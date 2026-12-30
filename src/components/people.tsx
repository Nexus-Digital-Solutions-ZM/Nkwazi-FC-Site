import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { TEAMS, type Photo, type TeamId } from "@/content/squad";
import { playerHref, playersOf, staffHref, staffOf, type PlayerProfile, type StaffProfile } from "@/lib/people";

const SWAP = "absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none";

/** Shows `front`, changing to `back` when the surrounding `group` is hovered or focused. */
export function HoverSwap({ front, back }: { front: ReactNode; back?: ReactNode }) {
  if (!back) return <div className="absolute inset-0">{front}</div>;
  return (
    <>
      <div className={`${SWAP} group-hover:opacity-0 group-focus-visible:opacity-0`}>{front}</div>
      <div className={`${SWAP} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}>{back}</div>
    </>
  );
}

function PersonPhoto({ photo, sizes }: { photo: Photo; sizes: string }) {
  return <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover object-top" />;
}

function Cutout({ src, sizes, className }: { src: string; sizes: string; className: string }) {
  return <Image src={src} alt="" fill sizes={sizes} className={`object-contain ${className}`} />;
}

type PictureProps<T> = { person: T; sizes: string };

/** Without photos a player is the club jersey, turning to show the number on the back. */
export function PlayerPicture({ person: { photo, actionPhoto, number }, sizes }: PictureProps<PlayerProfile>) {
  const jerseyBack = (
    <>
      <Cutout src="/images/jersey-blue-back.webp" sizes={sizes} className="p-[4%]" />
      {number && (
        <span aria-hidden className="poster tabular absolute inset-x-0 top-[23%] text-center text-[27cqw]">
          {number}
        </span>
      )}
    </>
  );
  return (
    <div className="@container relative aspect-square">
      <HoverSwap
        front={photo ? <PersonPhoto photo={photo} sizes={sizes} /> : <Cutout src="/images/jersey-blue-front.webp" sizes={sizes} className="p-[4%]" />}
        back={actionPhoto ? <PersonPhoto photo={actionPhoto} sizes={sizes} /> : photo ? undefined : jerseyBack}
      />
    </div>
  );
}

/** Without photos a staff member is the club crest, changing to the eagle. */
export function StaffPicture({ person: { photo, actionPhoto }, sizes }: PictureProps<StaffProfile>) {
  return (
    <div className="relative aspect-square">
      <HoverSwap
        front={photo ? <PersonPhoto photo={photo} sizes={sizes} /> : <Cutout src="/images/crest.png" sizes={sizes} className="p-[20%]" />}
        back={
          actionPhoto ? (
            <PersonPhoto photo={actionPhoto} sizes={sizes} />
          ) : photo ? undefined : (
            <Cutout src="/images/eagle-ink.webp" sizes={sizes} className="p-[12%]" />
          )
        }
      />
    </div>
  );
}

const CARD_SIZES = "(min-width: 1280px) 236px, (min-width: 640px) 33vw, 50vw";

type CardProps = { href: string; name: string; detail?: string; number?: number; children: ReactNode };

function Card({ href, name, detail, number, children }: CardProps) {
  return (
    <li>
      <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-royal text-white transition duration-200 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98] motion-reduce:transform-none">
        <div className="relative isolate overflow-hidden">
          <span aria-hidden className="absolute inset-y-0 right-[16%] -z-10 w-[22%] origin-bottom -skew-x-[18deg] bg-sky/20" />
          {children}
        </div>
        <span className="flex grow items-start justify-between gap-3 border-t-4 border-leaf bg-navy p-4">
          <span>
            <span className="block text-lg font-bold leading-tight group-hover:underline group-hover:underline-offset-4">{name}</span>
            {detail && <span className="mt-1 block text-white/90">{detail}</span>}
          </span>
          {number && <span className="poster tabular text-3xl">{number}</span>}
        </span>
      </Link>
    </li>
  );
}

const GRID = "grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4";

export const playerDetail = ({ position, captain }: PlayerProfile) => [position, captain && "Captain"].filter(Boolean).join(", ");

export function PlayerGrid({ team }: { team: TeamId }) {
  const players = playersOf(team);
  return (
    <>
      <ul className={`${GRID} xl:grid-cols-5`}>
        {players.map((player) => (
          <Card key={player.slug} href={playerHref(player)} name={player.name} detail={playerDetail(player)} number={player.number}>
            <PlayerPicture person={player} sizes={CARD_SIZES} />
          </Card>
        ))}
      </ul>
      {players[0].placeholder && <p className="mt-6 text-lg">The club will add the {TEAMS[team].name} players here.</p>}
    </>
  );
}

export function StaffGrid({ team }: { team: TeamId }) {
  const staff = staffOf(team);
  return (
    <>
      <ul className={GRID}>
        {staff.map((member) => (
          <Card key={member.slug} href={staffHref(member)} name={member.name} detail={member.role}>
            <StaffPicture person={member} sizes={CARD_SIZES} />
          </Card>
        ))}
      </ul>
      {staff.some((member) => member.placeholder) && (
        <p className="mt-6 text-lg">
          The club will add {staff[0].placeholder ? "the" : "the rest of the"} {TEAMS[team].name} staff here.
        </p>
      )}
    </>
  );
}
