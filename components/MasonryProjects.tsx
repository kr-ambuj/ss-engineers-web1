"use client";

import { useMemo, useState } from "react";
import type { Project, Sector } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";

const filters: { id: "all" | Sector; label: string }[] = [
  { id: "all", label: "All" },
  { id: "data-center", label: "Data Center" },
  { id: "workplace", label: "Workplace" },
  { id: "industrial", label: "Industrial / Warehouse" },
  { id: "residential", label: "Residential" },
  { id: "sports", label: "Sports" },
  { id: "retail", label: "Retail / Showroom" },
  { id: "mep", label: "MEP & Electrical" },
  { id: "facade", label: "Façade" },
];

type Props = {
  projects: Project[];
  showFilters?: boolean;
};

export function MasonryProjects({ projects, showFilters = true }: Props) {
  const [active, setActive] = useState<"all" | Sector>("all");

  const filtered = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((p) => p.sectors.includes(active));
  }, [projects, active]);

  return (
    <div>
      {showFilters ? (
        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const selected = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(f.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selected
                    ? "bg-navy text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      ) : null}
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {filtered.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-slate-500">
          No projects in this sector yet.
        </p>
      ) : null}
    </div>
  );
}
