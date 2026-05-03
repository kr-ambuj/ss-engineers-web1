import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { ProjectCard } from "@/components/ProjectCard";
import {
  getCaseStudyGallery,
  getProjectBySlug,
  getRelatedProjects,
  projects,
  sectorLabels,
} from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.client,
    description: `${project.scope} — ${project.location}.`,
    openGraph: {
      title: `${project.client} | ${siteConfig.name}`,
      description: project.scope,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(slug, 3);
  const gallery = getCaseStudyGallery(project);

  return (
    <article>
      <section className="relative h-[min(70vh,560px)] overflow-hidden bg-hero">
        <Image
          src={project.imageSrc}
          alt={project.imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/60 to-hero/20" />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-12 pt-24 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="mb-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-white/90 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All projects
          </Link>
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-200/95">
            {project.sectors.map((s) => sectorLabels[s]).join(" · ")}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {project.client}
          </h1>
          <p className="mt-3 flex items-center gap-2 text-slate-200">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden />
            {project.site} · {project.location}
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          <Meta label="Year" value={project.year} />
          <Meta label="Area" value={project.area ?? "—"} />
          <Meta
            label="Status"
            value={
              project.status === "ongoing"
                ? `Ongoing${project.projectCost ? ` · ${project.projectCost}` : ""}`
                : "Completed"
            }
          />
          <Meta label="Site" value={project.site} />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-navy">Scope of work</h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">{project.scope}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {gallery.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200"
            >
              <Image
                src={src}
                alt={`${project.imageAlt} — photo ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-navy">
              Related projects
            </h2>
            <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <CTABanner />
      </section>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-1 font-medium text-navy">{value}</p>
    </div>
  );
}
