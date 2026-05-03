import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ApproachSteps } from "@/components/ApproachSteps";
import { ValuesGrid } from "@/components/ValuesGrid";
import { CTABanner } from "@/components/CTABanner";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — mission, values, and turnkey construction delivery across India.`,
};

export default function AboutPage() {
  return (
    <div className="bg-background pt-16">
      <section className="border-b border-slate-200 bg-navy py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-200/90">
            About
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Building dreams, one milestone at a time
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-200">
            At {siteConfig.name}, we believe in building dreams with craftsmanship,
            discipline, and respect for the people who use the spaces we create.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="prose prose-lg prose-slate max-w-none">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-navy">
              Our mission
            </h2>
            <p>
              Our mission is to exceed the expectations of our clients by providing
              innovative solutions, exceptional service, and unparalleled quality in
              every project we undertake. We strive to build long-lasting
              relationships based on trust, professionalism, and reliability.
            </p>
            <p>
              {siteConfig.name} specialises in turnkey programmes — a single point of
              accountability for planning, procurement, execution, testing, and
              handover across the construction spectrum.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How we deliver"
            title="Our approach"
            subtitle="Structured phases reduce ambiguity, accelerate decisions, and protect budgets when interfaces multiply."
          />
          <div className="mt-10">
            <ApproachSteps />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading title="Values that guide us" />
        <div className="mt-10">
          <ValuesGrid />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-navy">
              Leadership & team
            </h2>
            <p className="mt-3 text-slate-600">
              Project leadership bios and organisation charts can be added here.
              Share profiles and we’ll publish a polished leadership grid with
              photography.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <CTABanner />
      </section>
    </div>
  );
}
