"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, durationMs: number, enabled: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [enabled, target, durationMs]);
  return value;
}

export function Stats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const proj = useCountUp(14, 1100, inView);
  const clients = useCountUp(10, 1100, inView);

  const items = [
    { top: "5 Lakh+", bottom: "Sq.Ft. delivered", animate: false },
    {
      top: `${proj}+`,
      bottom: "Projects executed",
      animate: true,
    },
    {
      top: `${clients}+`,
      bottom: "Marquee clients",
      animate: true,
    },
    { top: "Pan-India", bottom: "Delivery footprint", animate: false },
  ];

  return (
    <section ref={ref} className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-4 sm:px-6 lg:px-8">
        {items.map((s, i) => (
          <motion.div
            key={s.bottom}
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.06, duration: 0.45 }}
            className="text-center sm:text-left"
          >
            <p className="font-display text-3xl font-bold text-navy sm:text-4xl">
              {s.top}
            </p>
            <p className="mt-1 text-sm font-medium uppercase tracking-wide text-slate-500">
              {s.bottom}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
