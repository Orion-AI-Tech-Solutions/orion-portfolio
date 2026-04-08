import { Play } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

export function StatsSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section
      className="mb-32 bg-[#1A1A1A] px-6 py-24 text-white"
      {...sectionReveal}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-24">
          <motion.div
            className="relative flex h-32 w-48 items-center justify-center overflow-hidden rounded-2xl bg-gray-800"
            data-parallax-section
            {...getRevealProps()}
          >
            <Play fill="white" size={32} />
            <img
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80"
              className="absolute inset-0 h-full w-full object-cover opacity-50 will-change-transform"
              data-parallax-image
            />
          </motion.div>
          <motion.h3
            className="flex-1 text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-left"
            {...getRevealProps(0.08)}
          >
            We are passionate about empowering individuals and businesses to
            <span className="text-gray-500"> take control of their digital future</span>,
            user-first experiences.
          </motion.h3>
          <motion.div className="flex gap-12" {...getRevealProps(0.14)}>
            <div>
              <p className="mb-2 text-5xl font-bold">10</p>
              <p className="text-xs uppercase tracking-widest text-gray-500">
                Years of Experience
              </p>
            </div>
            <div>
              <p className="mb-2 text-5xl font-bold">200+</p>
              <p className="text-xs uppercase tracking-widest text-gray-500">
                Project Complete
              </p>
            </div>
            <div>
              <p className="mb-2 text-5xl font-bold">99%</p>
              <p className="text-xs uppercase tracking-widest text-gray-500">
                Client Satisfaction
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
