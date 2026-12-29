import type { ReactNode } from "react";

import { PageHeader, SectionTitle } from "@/components/brand";
import { PlayerGrid, StaffGrid } from "@/components/people";
import { TeamTabs, ViewTabs } from "@/components/team-tabs";
import { GROUPS, TEAMS, type GroupId } from "@/content/squad";
import { splitName, teamsIn, type View } from "@/lib/people";

export function TeamPage({ group, view, children }: { group: GroupId; view: View; children?: ReactNode }) {
  const { title, intro } = GROUPS[group];
  const [solid, outline] = splitName(title);
  const teams = teamsIn(group);
  const Grid = view === "staff" ? StaffGrid : PlayerGrid;

  return (
    <>
      <PageHeader solid={solid} outline={outline}>
        <p>{intro}</p>
      </PageHeader>
      <TeamTabs group={group} view={view} />
      <div className="shell py-10 md:py-14">
        <div className="mb-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <ViewTabs group={group} view={view} />
          {teams.length > 1 && (
            <ul className="flex flex-wrap gap-x-6">
              {teams.map((team) => (
                <li key={team}>
                  <a href={`#${team}`} className="inline-block py-1.5 font-semibold underline decoration-2 underline-offset-4 hover:decoration-leaf">
                    {TEAMS[team].name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {teams.length === 1 ? (
          <Grid team={teams[0]} />
        ) : (
          <div className="space-y-16">
            {teams.map((team) => {
              const [first, last] = splitName(TEAMS[team].name);
              return (
                <section key={team} id={team} aria-labelledby={`${team}-title`}>
                  <SectionTitle id={`${team}-title`} solid={first} outline={last} />
                  <p className="-mt-3 mb-6 text-lg font-semibold text-quiet md:-mt-5">{TEAMS[team].who}</p>
                  <Grid team={team} />
                </section>
              );
            })}
          </div>
        )}
        {children}
      </div>
    </>
  );
}
