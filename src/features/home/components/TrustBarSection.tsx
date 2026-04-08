import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

export function TrustBarSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section
      className="mb-32 border-y border-gray-100 px-6 pb-12 pt-6"
      {...sectionReveal}
    >
      <div className="mx-auto max-w-7xl">
        <motion.p
          className="mb-8 text-center text-xs font-bold uppercase tracking-widest text-gray-400"
          {...getRevealProps()}
        >
          Trusted by 20+ best companies
        </motion.p>
        <motion.div
          className="flex flex-wrap items-center justify-center gap-12 opacity-30 grayscale md:gap-24"
          {...getRevealProps(0.08)}
        >
          {["Logoisum", "Logoisum", "Logoisum", "Logoisum", "Logoisum"].map(
            (logo, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-black" />
                <span className="text-xl font-bold">{logo}</span>
              </div>
            ),
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
