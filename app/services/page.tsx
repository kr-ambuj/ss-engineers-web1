import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionHeading } from "@/components/SectionHeading";
import { CTABanner } from "@/components/CTABanner";
import { servicesByGroup } from "@/lib/services";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Services",
  description: `Turnkey construction, interiors, MEP, façades, and design-build services by ${siteConfig.name}.`,
};

export default function ServicesPage() {
  const grouped = servicesByGroup();

  return (
    <div className="pt-16">
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Services
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            One partner. Full stack delivery.
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-600">
            Explore our core offerings — from greenfield construction and warehouse
            programmes to mission-critical data centre and workplace interiors.
          </p>
        </div>
      </section>

      {(
        [
          {
            name: "Construction" as const,
            blurb:
              "Greenfield construction, warehouse delivery, and complex renovations with safety-first sequencing.",
            altBg: false,
          },
          {
            name: "Interiors" as const,
            blurb:
              "Workplace, residential, and data centre interior environments with coordinated MEP integration.",
            altBg: true,
          },
          {
            name: "Specialised" as const,
            blurb:
              "MEP, façades, design-build, and true turnkey delivery for multi-vendor programmes.",
            altBg: false,
          },
        ] as const
      ).map((block) => (
        <section
          key={block.name}
          className={block.altBg ? "bg-slate-50 py-16" : "bg-white py-16"}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title={block.name} subtitle={block.blurb} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {grouped[block.name].map((s, i) => (
                <ServiceCard key={s.id} service={s} index={i} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="font-display text-2xl font-bold text-navy">
            Need a bundled proposal?
          </h2>
          <p className="mt-3 text-slate-600">
            Tell us about your location, timeline, and scope — we’ll propose an
            integrated delivery model.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-accent-bright"
          >
            Get a Quote
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <CTABanner />
      </section>
    </div>
  );
}
