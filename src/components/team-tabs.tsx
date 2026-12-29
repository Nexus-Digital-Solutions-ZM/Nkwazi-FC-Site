import Link from "next/link";

import { GROUPS, type GroupId } from "@/content/squad";
import { GROUP_IDS, groupHref, type View } from "@/lib/people";

type TabsProps = { group: GroupId; view: View };

/** Men, Queens or Academy. Changing team keeps you on players or staff. */
export function TeamTabs({ group, view }: TabsProps) {
  return (
    <nav aria-label="Teams" className="border-b border-line">
      <ul className="shell flex gap-8">
        {GROUP_IDS.map((id) => (
          <li key={id}>
            <Link
              href={groupHref(id, view)}
              aria-current={id === group ? "page" : undefined}
              className="poster block border-b-4 border-transparent py-4 text-xl text-quiet hover:border-sky aria-[current=page]:border-leaf aria-[current=page]:text-royal"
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
      <ul className="inline-flex border-2 border-royal">
        {VIEWS.map(({ id, label }) => (
          <li key={id}>
            <Link
              href={groupHref(group, id)}
              aria-current={id === view ? "page" : undefined}
              className="block min-w-28 px-6 py-2.5 text-center text-lg font-bold text-royal hover:bg-mist aria-[current=page]:bg-royal aria-[current=page]:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
