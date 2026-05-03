import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { ApproachSteps } from "@/components/ApproachSteps";
import { MasonryProjects } from "@/components/MasonryProjects";
import { Testimonials } from "@/components/Testimonials";
import { ClientLogos } from "@/components/ClientLogos";
import { ValuesGrid } from "@/components/ValuesGrid";
import { CTABanner } from "@/components/CTABanner";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/services";
import { getFeaturedProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <Hero />
      <Stats />
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="About us"
            title={`${siteConfig.tagline}.`}
            subtitle={`${siteConfig.name} delivers turnkey planning and construction — a single partner for everything that comes to mind in the construction sector. From data centres and workplace interiors to warehouses, MEP, façades, and design-build programmes.`}
          />
          <Reveal>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-lg leading-relaxed text-slate-700">
                Our mission is to exceed expectations through innovative solutions,
                disciplined execution, and uncompromising quality — building
                long-term relationships grounded in trust and professionalism.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex font-semibold text-accent hover:text-accent-bright"
              >
                Read our story →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Capabilities"
            title="Services built for complex programmes"
            subtitle="One-point accountability across construction, interiors, and specialised packages — engineered for speed, safety, and clarity."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex font-semibold text-navy underline-offset-4 hover:underline"
            >
              View all services →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our approach"
          title="Discover. Design. Build. Handover."
          subtitle="A clear methodology keeps budgets, interfaces, and milestones aligned — especially when programmes involve multiple vendors and fast-moving sites."
        />
        <div className="mt-12">
          <ApproachSteps />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured work"
            title="Recent projects that define our range"
            subtitle="From mission-critical data centre interfaces to large-format automotive and industrial programmes — executed with precision."
          />
          <div className="mt-12">
            <MasonryProjects projects={featured} showFilters={false} />
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/projects"
              className="inline-flex rounded-full bg-navy px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-navy-light"
            >
              View all projects
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Transformation stories"
          title="What clients experience working with us"
          subtitle="Placeholder testimonials — replace with approved quotes from your marquee engagements."
        />
        <div className="mt-10">
          <Testimonials />
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Trusted partners"
            title="Engineering credibility across sectors"
            subtitle="We’re proud to support leading brands across technology, automotive, industrial, and institutional programmes."
            align="center"
          />
          <div className="mt-10">
            <ClientLogos />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why SS Engineers"
          title="Values that govern every site decision"
        />
        <div className="mt-10">
          <ValuesGrid />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <CTABanner />
      </section>
    </>
  );
}
