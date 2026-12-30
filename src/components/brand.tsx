import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** The shirt sash: green, white, navy and a thin white line. The parent gives it a slant. */
export function Sash({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none flex overflow-hidden ${className}`}>
      <span className="w-[42%] bg-leaf" />
      <span className="w-[14%] bg-white" />
      <span className="w-[34%] bg-navy" />
      <span className="w-[10%] bg-white" />
    </div>
  );
}

/** Faint slanted bands, like the brush strokes printed on the shirt. */
export function Strokes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <span className="absolute inset-y-0 left-[4%] w-24 origin-bottom -skew-x-[18deg] bg-sky/15" />
      <span className="absolute inset-y-0 left-[16%] w-6 origin-bottom -skew-x-[18deg] bg-sky/20" />
      <span className="absolute inset-y-0 left-[31%] w-44 origin-bottom -skew-x-[18deg] bg-sky/10" />
    </div>
  );
}

export function Crest({ className = "", preload = false }: { className?: string; preload?: boolean }) {
  return (
    <Image src="/images/crest.png" alt="" width={410} height={398} sizes="112px" preload={preload} className={className} />
  );
}

/** One solid word and one outlined word, as on the club's posters. */
export function PosterTitle({ solid, outline }: { solid: string; outline: string }) {
  return (
    <>
      {solid} <span className="outlined">{outline}</span>
    </>
  );
}

export function SectionTitle({
  solid,
  outline,
  id,
  link,
  className = "text-royal",
}: {
  solid: string;
  outline: string;
  id?: string;
  link?: { href: string; label: string };
  className?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-8">
      <h2 id={id} className={`poster text-4xl md:text-5xl ${className}`}>
        <PosterTitle solid={solid} outline={outline} />
      </h2>
      {link && (
        <Link href={link.href} className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4 hover:decoration-leaf">
          {link.label}
        </Link>
      )}
    </div>
  );
}

const BUTTONS = {
  light: "bg-white text-royal hover:bg-mist",
  outline: "border-2 border-white/70 text-white hover:bg-white hover:text-royal",
  royal: "bg-royal text-white hover:bg-navy",
};

const buttonClass = (look: keyof typeof BUTTONS) =>
  `inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2.5 text-center font-bold transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.97] motion-reduce:transform-none ${BUTTONS[look]}`;

/** For pages of this site. */
export function ButtonLink({ look, className = "", ...props }: ComponentProps<typeof Link> & { look: keyof typeof BUTTONS }) {
  return <Link {...props} className={`${buttonClass(look)} ${className}`} />;
}

/** For calendar files, WhatsApp and other addresses outside the site's own pages. */
export function ButtonAnchor({ look, className = "", ...props }: ComponentProps<"a"> & { look: keyof typeof BUTTONS }) {
  return <a {...props} className={`${buttonClass(look)} ${className}`} />;
}

/** The blue band at the top of every page except the home page. */
export function PageHeader({ solid, outline, children }: { solid: string; outline: string; children?: ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden bg-royal text-white">
      <Strokes />
      <Sash className="absolute inset-y-0 right-[6%] w-16 origin-bottom -skew-x-[18deg] md:right-[10%] md:w-28" />
      <div className="shell py-12 md:py-16">
        <h1 className="poster max-w-[75%] text-5xl md:text-7xl">
          <PosterTitle solid={solid} outline={outline} />
        </h1>
        {children && <div className="mt-4 max-w-[34rem] pr-20 text-lg text-white/90 md:pr-0">{children}</div>}
      </div>
    </header>
  );
}
