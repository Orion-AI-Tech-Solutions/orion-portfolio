import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

const proofItems = [
  {
    label: "Product systems",
    detail: "Web platforms, internal tools, and delivery-critical workflows.",
    icon: Workflow,
  },
  {
    label: "AI automation",
    detail: "Operational assistants, workflows, and decision support layers.",
    icon: Sparkles,
  },
  {
    label: "Senior execution",
    detail: "Focused teams that move from architecture to shipped experience.",
    icon: BadgeCheck,
  },
] as const;

export function HeroSection() {
  const { getHeroProps, shouldReduceMotion } = useHomeMotion();

  return (
    <section className="relative mb-32 min-h-[calc(100svh-1.5rem)] overflow-hidden px-6 pb-8 pt-28 text-white sm:pt-32 lg:pt-36">
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.avif"
          alt="Orion engineering collaboration"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.9)_0%,rgba(20,20,20,0.38)_44%,rgba(20,20,20,0.38)_70%,rgba(10,12,14,0.66)_100%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-9rem)] max-w-7xl flex-col justify-between gap-14">
        <div className="max-w-4xl pt-8 sm:pt-12 lg:pt-20">
          <motion.p
            {...getHeroProps()}
            className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70"
          >
            Orion
          </motion.p>
          <motion.h1
            {...getHeroProps(0.1)}
            className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-balance sm:text-6xl md:text-7xl lg:text-[5.3rem]"
          >
            Software engineering for teams building products.
          </motion.h1>
          <motion.p
            {...getHeroProps(0.18)}
            className="mt-8 max-w-2xl text-base leading-7 text-white/78 sm:text-lg sm:leading-8"
          >
            Orion partners with ambitious teams to design and deliver modern
            software, operational automation, and AI-enabled workflows with
            stronger architecture, sharper UX, and less delivery drag.
          </motion.p>
          <motion.div
            {...getHeroProps(0.28)}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              to="/services"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-base font-semibold text-[#121416] transition-colors hover:bg-white/92"
            >
              Explore services
              <ArrowUpRight size={18} />
            </Link>
            <Link
              to="/works"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/18 bg-white/8 px-7 py-3 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/14"
            >
              See recent work
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                duration: 0.76,
                delay: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }
          }
          className="grid gap-6 border-t border-white/12 pt-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {proofItems.map((item) => (
            <div
              key={item.label}
              className="flex gap-4 rounded-2xl bg-black/18 p-5 backdrop-blur-[2px]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/16 bg-white/10 text-white">
                <item.icon size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.02em] text-white">
                  {item.label}
                </p>
                <p className="mt-1 text-sm leading-6 text-white/72">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
