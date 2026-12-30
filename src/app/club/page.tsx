import type { Metadata } from "next";
import Image from "next/image";

import { ButtonAnchor, PageHeader, SectionTitle } from "@/components/brand";
import { CLUB, PARTNERS } from "@/content/club";

export const metadata: Metadata = {
  title: "The club",
  description: "The story of Nkwazi Football Club, its ground in Lusaka and its partners.",
};

const STORY = [
  { year: "1978", text: "The club is founded in Lusaka. It plays as Zambia Police Football Club before taking the name Nkwazi, the fish eagle." },
  { year: "2014", text: "Nkwazi win promotion from Division One South to the top flight." },
  { year: "2026", text: "Nkwazi finish 14th in the 2025–26 Super League with 37 points, then start the Transition Season in Stream B." },
];

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${CLUB.ground.name}, ${CLUB.ground.city}, Zambia`)}`;

export default function ClubPage() {
  return (
    <>
      <PageHeader solid="High" outline="flying">
        <p>Nkwazi means fish eagle. It is on the crest, across the shirt and down the side of the bus.</p>
      </PageHeader>

      <section className="shell grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionTitle solid="Our" outline="story" />
          <ol className="border-t-4 border-royal">
            {STORY.map(({ year, text }) => (
              <li key={year} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-6">
                <span className="poster tabular text-4xl text-royal">{year}</span>
                <p className="text-lg leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed">
            The Zambia Police Service sponsors the club, and the squad brings police officers and civilians together in one
            dressing room.
          </p>
        </div>
        <div className="relative aspect-3/2 self-start overflow-hidden rounded-3xl bg-mist">
          <Image
            src="/images/team-bus.jpg"
            alt="The navy team bus with a white fish eagle, the club name and the crest on its side"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section id="ground" className="bg-mist">
        <div className="shell py-14 md:py-20">
          <SectionTitle solid="The" outline="ground" />
          <div className="flex flex-wrap items-center justify-between gap-6 border-t-4 border-royal pt-6">
            <div>
              <p className="text-3xl font-bold">
                {CLUB.ground.name}, {CLUB.ground.city}
              </p>
              <p className="mt-2 text-lg">Home of Nkwazi, with room for {CLUB.ground.capacity.toLocaleString("en-GB")}.</p>
            </div>
            <ButtonAnchor look="royal" href={mapUrl} target="_blank" rel="noopener">
              Get directions
            </ButtonAnchor>
          </div>
        </div>
      </section>

      <section className="shell py-14 md:py-20">
        <SectionTitle solid="Our" outline="partners" />
        <ul className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
          {PARTNERS.map(({ name, logo }) => (
            <li key={name} className="flex flex-col items-center justify-center gap-5 bg-white px-6 py-10 text-center">
              {logo && <Image {...logo} alt="" sizes="380px" className="h-20 w-auto max-w-full object-contain" />}
              <span className={logo ? "font-bold" : "max-w-48 text-2xl font-bold leading-tight"}>{name}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
