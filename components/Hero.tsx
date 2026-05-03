"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { brochureHeroImage } from "@/lib/brochure";

const words = ["We", "Build", "Dreams."];

export function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-hero">
      <div className="absolute inset-0">
        <Image
          src={brochureHeroImage}
          alt="Construction site from SS Engineers company profile"
          fill
          priority
          className="object-cover animate-kenburns"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-hero/80 via-hero/70 to-hero/95"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-200/90">
          {siteConfig.name}
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {words.map((w, i) => (
            <motion.span
              key={`${w}-${i}`}
              className="inline-block mr-[0.18em] last:mr-0"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mt-6 max-w-2xl text-lg text-slate-200 sm:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55 }}
        >
          {siteConfig.tagline}. Turnkey planning & construction across offices,
          industrial campuses, data centres, interiors, MEP, façades — delivered with
          integrity and precision.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.55 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber-900/30 transition hover:bg-accent-bright"
          >
            View Our Work
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
          >
            Get a Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
