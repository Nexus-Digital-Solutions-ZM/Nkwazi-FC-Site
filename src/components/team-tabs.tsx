import Link from "next/link";

import { GROUPS, type GroupId } from "@/content/squad";
import { GROUP_IDS, groupHref, type View } from "@/lib/people";

type TabsProps = { group: GroupId; view: View };

/** Men, Queens or Academy. Changing team keeps you on players or staff. */
export function TeamTabs({ group, view }: TabsProps) {
  return (
    <nav aria-label="Teams" className="border-b border-line">
      <ul className="shell flex gap-2 overflow-x-auto py-3">
        {GROUP_IDS.map((id) => (
          <li key={id}>
            <Link
              href={groupHref(id, view)}
              aria-current={id === group ? "page" : undefined}
              className="poster flex min-h-11 items-center rounded-full px-4 py-2 text-lg text-quiet transition hover:bg-mist active:scale-95 aria-[current=page]:bg-royal aria-[current=page]:text-white sm:px-5 sm:text-xl"
            >
              {GROUPS[id].label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const VIEWS: { id: View; label: string }[] = [
  { id: "players", label: "Players" },
  { id: "staff", label: "Staff" },
];

export function ViewTabs({ group, view }: TabsProps) {
  return (
    <nav aria-label={`${GROUPS[group].title}: players or staff`}>
      <ul className="inline-flex rounded-full border-2 border-royal p-1">
        {VIEWS.map(({ id, label }) => (
          <li key={id}>
            <Link
              href={groupHref(group, id)}
              aria-current={id === view ? "page" : undefined}
              className="flex min-h-11 min-w-28 items-center justify-center rounded-full px-6 text-lg font-bold text-royal hover:bg-mist aria-[current=page]:bg-royal aria-[current=page]:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
