import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

export function CaseStudySection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section
      id="case-study"
      className="mb-32 px-6"
      {...sectionReveal}
    >
      <motion.div
        className="mx-auto mb-16 max-w-7xl text-center"
        {...getRevealProps()}
      >
        <div className="mb-4 flex items-center justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#C5FF00]" />
          <span className="text-xs font-bold uppercase tracking-widest">
            Case Study
          </span>
        </div>
        <h2 className="text-5xl font-bold tracking-tight">
          Recent <span className="text-gray-400">Case Study</span>
        </h2>
      </motion.div>

      <div className="mx-auto max-w-7xl space-y-12">
        {[1, 2].map((i) => (
          <motion.div
            key={i}
            className="grid grid-cols-1 items-center gap-16 rounded-[40px] border border-gray-100 bg-white p-8 md:p-16 lg:grid-cols-2"
            {...getRevealProps((i - 1) * 0.08)}
          >
            <div
              className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-gray-50 p-12"
              data-parallax-section
            >
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
                  className="h-full w-full object-cover opacity-20 will-change-transform"
                  data-parallax-image
                />
                <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold opacity-10">
                  MOCKUP
                </div>
              </div>
            </div>
            <div>
              <h3 className="mb-6 text-3xl font-bold">
                FlowWell — Redesigning a Seamless Wellness Experience
              </h3>
              <p className="mb-8 text-gray-500">
                Wiz is a modern wellness startup focused on promoting mental and
                physical well-being through holistic products and personalized
                services.
              </p>
              <div className="mb-12 grid grid-cols-2 gap-8">
                <div>
                  <h5 className="mb-2 font-bold">Problem</h5>
                  <p className="text-sm text-gray-400">
                    Their existing page lacked clarity, visual appeal.
                  </p>
                </div>
                <div>
                  <h5 className="mb-2 font-bold">Process</h5>
                  <p className="text-sm text-gray-400">
                    I researched the wellness industry, mapped the user.
                  </p>
                </div>
                <div>
                  <h5 className="mb-2 font-bold">Solution</h5>
                  <p className="text-sm text-gray-400">
                    Designed a responsive landing page that clearly.
                  </p>
                </div>
                <div>
                  <h5 className="mb-2 font-bold">Result</h5>
                  <p className="text-sm text-gray-400">
                    +38% increase in signups, 50% drop bounce rate.
                  </p>
                </div>
              </div>
              <Link
                to="/works"
                className="inline-flex items-center gap-2 rounded-full bg-black px-8 py-3 text-sm font-bold text-white"
              >
                See Our Works
                <ArrowUpRight size={18} className="text-[#C5FF00]" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
