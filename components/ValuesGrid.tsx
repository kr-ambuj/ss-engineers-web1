import { Handshake, Lightbulb, Shield, Star, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const values = [
  {
    title: "Quality",
    text: "We are committed to the highest standards in every project, regardless of size or complexity.",
    icon: Star,
  },
  {
    title: "Integrity",
    text: "Honest, transparent, and ethical — building trust with clients, partners, and our people.",
    icon: Handshake,
  },
  {
    title: "Safety",
    text: "The safety of our people and sites is non-negotiable — training, systems, and discipline on the ground.",
    icon: Shield,
  },
  {
    title: "Innovation",
    text: "We adopt better materials, methods, and technology to improve speed, sustainability, and value.",
    icon: Lightbulb,
  },
  {
    title: "Collaboration",
    text: "We work as one team with clients, designers, and vendors to keep programmes aligned and moving.",
    icon: Users,
  },
];

export function ValuesGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {values.map((v, i) => {
        const Icon = v.icon;
        return (
          <Reveal key={v.title} delay={i * 0.05}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {v.text}
              </p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
