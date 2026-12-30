"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";

const KITS = [
  { colour: "blue", name: "Blue", band: "bg-sky/15" },
  { colour: "white", name: "White", band: "bg-royal/10" },
  { colour: "green", name: "Green", band: "bg-leaf/15" },
];
const SIDES = ["front", "back"] as const;

/** A shirt that turns round: on hover with a mouse, on tap or Enter otherwise. */
function Shirt({ colour, name, band }: (typeof KITS)[number]) {
  const [turned, setTurned] = useState(false);
  const hover = (value: boolean) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") setTurned(value);
  };

  return (
    <li className="w-[78%] shrink-0 snap-center sm:w-[46%] md:w-auto">
      <button
        type="button"
        aria-pressed={turned}
        aria-label={`${name} jersey: show the back`}
        onClick={() => setTurned(!turned)}
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
        className="group relative isolate block w-full cursor-pointer overflow-hidden rounded-3xl bg-white p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"
      >
        <span aria-hidden className={`absolute inset-y-0 right-[18%] -z-10 w-[28%] origin-bottom -skew-x-[18deg] ${band}`} />
        <span className="block [perspective:1200px]">
          <span className={`relative block aspect-7/9 transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none ${turned ? "[transform:rotateY(180deg)]" : ""}`}>
            {SIDES.map((side) => (
              <Image
                key={side}
                src={`/images/jersey-${colour}-${side}.webp`}
                alt={`The ${colour} Nkwazi jersey from the ${side}`}
                fill
                sizes="(min-width: 768px) 360px, 78vw"
                className={`object-contain drop-shadow-xl [backface-visibility:hidden] ${side === "back" ? "[transform:rotateY(180deg)]" : ""}`}
              />
            ))}
          </span>
        </span>
        <span className="mt-4 flex items-baseline justify-between gap-3">
          <span className="poster text-3xl text-royal">{name}</span>
          <span className="font-semibold text-quiet">{turned ? "Back" : "Front"}</span>
        </span>
      </button>
    </li>
  );
}

export function KitRoom() {
  return (
    <section aria-labelledby="kits" className="bg-mist">
      <div className="shell py-12 md:py-24">
        <h2 id="kits" className="poster text-5xl text-royal lg:text-7xl">
          Wear the <span className="outlined">wings</span>
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg">
          Blue, white and green, made by Jumbe Sports. Every jersey carries the sash and a fish eagle on the front, and the
          words Service, Honour, Pride on the back.
        </p>
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-3 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
          {KITS.map((kit) => (
            <Shirt key={kit.colour} {...kit} />
          ))}
        </ul>
      </div>
    </section>
  );
}
