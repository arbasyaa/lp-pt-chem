"use client";

import { motion } from "framer-motion";
import { trainingList } from "@/constants/training-list";
import { useReducedMotion } from "framer-motion";

export function TrainingShowcase() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      id="training-overview"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto w-full max-w-6xl px-5 py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-chem-green sm:text-sm">Training</p>
          <h2 className="mt-2 max-w-3xl text-[1.9rem] font-semibold text-chem-slate sm:text-4xl">
            Program sertifikasi praktis untuk penguatan kompetensi SDM
          </h2>
        </div>
        <p className="max-w-md text-[0.95rem] leading-7 text-chem-slate/72">
          Materi pelatihan mencakup K3, teknis kelistrikan, keamanan pangan, hingga awareness
          PROPER dan HAZOPS.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {trainingList.map((item, index) => (
          <motion.article
            key={item}
            whileHover={reducedMotion ? undefined : { y: -3, scale: 1.01 }}
            whileTap={reducedMotion ? undefined : { scale: 0.995 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="group relative overflow-hidden rounded-2xl border border-chem-blue/10 bg-white/95 px-5 py-4 shadow-sm"
          >
            <div className="absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-chem-green to-chem-blue" />
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-chem-blue/70">
              Training {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-1 text-[1.03rem] font-semibold leading-7 text-chem-slate">{item}</h3>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
