import { ClipboardList, Hammer, PartyPopper, PenLine } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const steps = [
  {
    title: "Discover",
    body: "Site diagnostics, constraints, and stakeholder alignment — budgets and timelines defined upfront.",
    icon: ClipboardList,
  },
  {
    title: "Design",
    body: "Engineered layouts, coordinated services, and procurement-ready drawings — fewer surprises on site.",
    icon: PenLine,
  },
  {
    title: "Build",
    body: "Safety-led execution with disciplined QA/QC, vendor orchestration, and transparent reporting.",
    icon: Hammer,
  },
  {
    title: "Handover",
    body: "Testing, commissioning, documentation, and walkthroughs — a clean handover you can operate from day one.",
    icon: PartyPopper,
  },
];

export function ApproachSteps() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.title} delay={i * 0.08}>
            <div className="relative h-full rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <span className="absolute right-4 top-4 font-display text-4xl font-bold text-accent/20">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy shadow-sm ring-1 ring-slate-100">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {s.body}
              </p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
