"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/testimonials";
import { Reveal } from "@/components/Reveal";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const next = () => setI((v) => (v + 1) % testimonials.length);
  const prev = () =>
    setI((v) => (v - 1 + testimonials.length) % testimonials.length);

  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-navy to-navy-light p-8 text-white shadow-xl sm:p-10">
        <Quote className="h-10 w-10 text-amber-300/80" aria-hidden />
        <div className="mt-6 min-h-[8rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="text-lg leading-relaxed text-slate-100 sm:text-xl"
            >
              “{t.quote}”
            </motion.blockquote>
          </AnimatePresence>
          <div className="mt-6 border-t border-white/15 pt-6">
            <p className="font-semibold">{t.author}</p>
            <p className="text-sm text-slate-300">
              {t.role}, {t.company}
            </p>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex gap-2">
            {testimonials.map((x, idx) => (
              <button
                key={x.id}
                type="button"
                aria-label={`Go to testimonial ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  idx === i ? "bg-amber-300" : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 transition hover:bg-white/20"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 transition hover:bg-white/20"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
