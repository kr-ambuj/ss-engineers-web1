import { Award } from "lucide-react";
import { Reveal } from "@/components/Reveal";

/** Optional strip — populate when certifications are available */
export function AwardsStrip() {
  return (
    <Reveal>
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-5">
        <Award className="h-8 w-8 text-accent" aria-hidden />
        <div>
          <p className="font-display font-semibold text-navy">
            Awards & certifications
          </p>
          <p className="text-sm text-slate-600">
            Add ISO, industry awards, or client recognitions here when available —
            this block is designed to flex with your credentials.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
