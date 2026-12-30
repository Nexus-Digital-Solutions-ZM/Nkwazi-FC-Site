"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type Leg = { id: string; date: string; label: string; total?: number; outcome?: string };

/** The season as the eagle's flight: the line climbs with every point won. */
export function FlightPath({ legs }: { legs: Leg[] }) {
  const flown = legs.filter((leg) => leg.total !== undefined);
  const [at, setAt] = useState(Math.max(0, flown.length - 1));
  const top = Math.max(1, ...flown.map((leg) => leg.total!));
  const x = (index: number) => ((index + 0.5) / legs.length) * 100;
  /** A match still to play stays level with the latest total. */
  const y = (index: number) => 88 - ((legs[index].total ?? flown.at(-1)?.total ?? 0) / top) * 72;
  const points = (from: number, to: number) =>
    legs.slice(from, to).map((_, offset) => `${x(from + offset)},${y(from + offset)}`).join(" ");
  const chosen = legs[at];
  const step = "grid size-12 shrink-0 place-items-center rounded-full border-2 border-white/50 text-2xl transition hover:bg-white hover:text-royal active:scale-95 disabled:opacity-30";

  return (
    <div>
      <div className="relative h-56 md:h-80">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full fill-none">
          <polyline points={points(0, flown.length)} className="stroke-sky" strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <polyline points={points(Math.max(0, flown.length - 1), legs.length)} className="stroke-white/40" strokeWidth="2" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
        </svg>
        <ul className="absolute inset-0 flex">
          {legs.map((leg, index) => (
            <li key={leg.id} className="relative flex-1">
              <button type="button" aria-pressed={index === at} onClick={() => setAt(index)} className="group absolute inset-0 w-full cursor-pointer">
                <span className="sr-only">{`${leg.date}, ${leg.label}`}</span>
                <span
                  aria-hidden
                  style={{ top: `${y(index)}%` }}
                  className={`absolute left-1/2 size-2.5 -translate-1/2 rounded-full transition group-hover:scale-150 md:size-4 ${leg.outcome === "W" ? "bg-leaf ring-2 ring-white" : leg.total === undefined ? "border-2 border-white/60" : "bg-white"}`}
                />
              </button>
            </li>
          ))}
        </ul>
        <Image
          src="/images/crest.png"
          alt=""
          width={410}
          height={398}
          sizes="56px"
          style={{ left: `${x(at)}%`, top: `${y(at)}%` }}
          className="pointer-events-none absolute w-10 -translate-x-1/2 -translate-y-[115%] transition-all duration-500 ease-out motion-reduce:transition-none md:w-14"
        />
      </div>
      <div className="mt-4 flex items-center gap-4 border-t border-white/20 pt-5">
        <button type="button" aria-label="Previous match" disabled={at === 0} onClick={() => setAt(at - 1)} className={step}>‹</button>
        <p aria-live="polite" className="min-w-0 flex-1 text-center">
          <span className="block text-white/80">{chosen.date}</span>
          <Link href={`/matches/${chosen.id}`} className="block text-lg font-bold underline underline-offset-4 md:text-2xl">
            {chosen.label}
          </Link>
          <span className="block text-white/80">{chosen.total === undefined ? "Still to play" : `${chosen.total} points after this match`}</span>
        </p>
        <button type="button" aria-label="Next match" disabled={at === legs.length - 1} onClick={() => setAt(at + 1)} className={step}>›</button>
      </div>
    </div>
  );
}
