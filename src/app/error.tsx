"use client";

import { PageHeader } from "@/components/brand";

/** Shown when a page fails to load, in place of a blank or technical screen. */
export default function ErrorPage() {
  return (
    <>
      <PageHeader solid="Off" outline="target">
        <p>This page didn’t load. Check your connection and try again.</p>
      </PageHeader>
      <div className="shell py-12">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="min-h-12 cursor-pointer rounded-full bg-royal px-6 font-bold text-white transition-colors hover:bg-navy"
        >
          Try again
        </button>
      </div>
    </>
  );
}
