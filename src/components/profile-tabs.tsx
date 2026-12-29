"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

/** Every panel is in the page from the start, so search engines read them too. */
export function ProfileTabs({ name, panels }: { name: string; panels: Record<string, ReactNode> }) {
  const tabs = Object.keys(panels);
  const [current, setCurrent] = useState(tabs[0]);
  const id = useId();

  function moveWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    const at = tabs.indexOf(current);
    const last = tabs.length - 1;
    const to = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    setCurrent(tabs[to]);
    event.currentTarget.querySelectorAll("button")[to].focus();
  }

  return (
    <>
      <div className="border-b border-line">
        <div role="tablist" aria-label={`About ${name}`} onKeyDown={moveWithKeys} className="shell flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`${id}-${tab}-tab`}
              aria-controls={`${id}-${tab}`}
              aria-selected={tab === current}
              tabIndex={tab === current ? 0 : -1}
              onClick={() => setCurrent(tab)}
              className="poster cursor-pointer border-b-4 border-transparent py-4 text-xl text-quiet hover:border-sky focus-visible:-outline-offset-3 aria-selected:border-leaf aria-selected:text-royal"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      {tabs.map((tab) => (
        <div
          key={tab}
          role="tabpanel"
          id={`${id}-${tab}`}
          aria-labelledby={`${id}-${tab}-tab`}
          hidden={tab !== current}
          tabIndex={0}
          className="shell py-10 md:py-14"
        >
          {panels[tab]}
        </div>
      ))}
    </>
  );
}
