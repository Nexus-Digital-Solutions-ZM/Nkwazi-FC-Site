"use client";

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
};
const currentSecond = () => Math.floor(Date.now() / 1000);
/** The server does not know the visitor's clock, so the numbers appear in the browser. */
const onServer = () => null;

export function Countdown({ to }: { to: string }) {
  const now = useSyncExternalStore(subscribe, currentSecond, onServer);
  const left = now === null ? null : Math.max(0, Math.floor(new Date(to).getTime() / 1000) - now);
  if (left === 0) return null;

  const units = [
    { label: "days", value: left && Math.floor(left / 86400) },
    { label: "hours", value: left && Math.floor(left / 3600) % 24 },
    { label: "mins", value: left && Math.floor(left / 60) % 60 },
    { label: "secs", value: left && left % 60 },
  ];

  return (
    <div role="timer" aria-label="Time to kick-off" className="grid max-w-[22rem] grid-cols-4 divide-x divide-white/20 rounded-2xl border-b-4 border-leaf bg-navy text-center">
      {units.map(({ label, value }) => (
        <div key={label} className="py-3">
          <span className="poster tabular block text-3xl min-[360px]:text-4xl md:text-5xl">
            {value === null ? "--" : String(value).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-sm text-white/80">{label}</span>
        </div>
      ))}
    </div>
  );
}
