import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import type { Service } from "@/lib/services";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  return (
    <Reveal delay={index * 0.05}>
      <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/5 text-navy transition group-hover:bg-accent/10 group-hover:text-accent">
          <Icon className="h-5 w-5" aria-hidden />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-navy">
          {service.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {service.blurb}
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex text-sm font-semibold text-accent hover:text-accent-bright"
        >
          Get a Quote →
        </Link>
      </div>
    </Reveal>
  );
}
