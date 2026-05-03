import type { Metadata } from "next";
import { MasonryProjects } from "@/components/MasonryProjects";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore ${siteConfig.name} projects across data centres, workplaces, industrial, MEP, façades, and turnkey construction.`,
};

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Portfolio
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Proof across sectors
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-600">
            Filter by sector to explore programmes similar to yours. Imagery uses
            placeholders — swap in real site photography anytime.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <MasonryProjects projects={projects} showFilters />
      </section>
    </div>
  );
}
