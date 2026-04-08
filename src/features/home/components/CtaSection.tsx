import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

export function CtaSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section className="mb-32 px-6" {...sectionReveal}>
      <div
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[60px] bg-[#1A1A1A] p-12 md:p-24"
        data-parallax-section
      >
        <motion.div className="relative z-10 max-w-2xl" {...getRevealProps()}>
          <h2 className="mb-8 text-5xl font-bold leading-tight tracking-tighter text-white md:text-7xl">
            Are You Ready to Make a Real Difference in the World?
          </h2>
          <p className="mb-12 text-lg text-gray-400">
            Extraordinary things happen when passionate minds unite—let's create
            something unforgettable and meaningful, side by side.
          </p>
          <Link
            to="/works"
            className="inline-flex items-center gap-2 rounded-full bg-[#C5FF00] px-10 py-5 font-bold text-black transition-transform hover:scale-105"
          >
            See Our Works
            <ArrowUpRight size={24} />
          </Link>
        </motion.div>

        <motion.div
          className="absolute right-0 bottom-0 hidden p-12 lg:block"
          data-float-y="-28"
          {...getRevealProps(0.1)}
        >
          <div className="flex flex-col gap-8 text-white">
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
                Trusted by 560+ Happy Clients
              </p>
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?u=cta-${i}`}
                    className="h-12 w-12 rounded-full border-4 border-[#1A1A1A]"
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-12">
              <div>
                <p className="text-4xl font-bold">200+</p>
                <p className="text-xs uppercase tracking-widest text-gray-500">
                  Completed Projects
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold">4.9</p>
                <p className="text-xs uppercase tracking-widest text-gray-500">
                  Rating on Marketplaces
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-white/5 to-transparent" />
      </div>
    </motion.section>
  );
}
