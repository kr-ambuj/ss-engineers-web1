import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Project } from "@/lib/projects";
import { sectorLabels } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  const primarySector = project.sectors[0];
  return (
    <article className="group masonry-break overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-90" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/95">
              {sectorLabels[primarySector]}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white">
              {project.client}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-xs text-slate-200">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {project.location}
            </p>
          </div>
          {project.status === "ongoing" ? (
            <span className="absolute right-3 top-3 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-semibold text-white">
              Ongoing
            </span>
          ) : null}
        </div>
        <div className="p-4">
          <p className="line-clamp-2 text-sm text-slate-600">{project.scope}</p>
          <p className="mt-3 text-xs font-medium text-slate-400">{project.year}</p>
        </div>
      </Link>
    </article>
  );
}
