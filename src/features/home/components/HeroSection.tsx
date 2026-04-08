import { Globe, Github, Linkedin, Twitter } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

export function HeroSection() {
  const { getHeroProps, shouldReduceMotion } = useHomeMotion();

  return (
    <section className="mb-32 px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p {...getHeroProps()} className="mb-4 text-lg font-medium">
            Hey there, We're
          </motion.p>
          <motion.h1
            {...getHeroProps(0.1)}
            className="mb-8 text-7xl font-bold leading-[0.9] tracking-tighter md:text-9xl"
          >
            Luminara
          </motion.h1>
          <motion.p
            {...getHeroProps(0.2)}
            className="mb-12 max-w-md text-lg text-gray-500"
          >
            Engineering high-performance software solutions that stand out.
            Helping brands scale with cutting-edge technology.
          </motion.p>
          <motion.div {...getHeroProps(0.3)} className="flex items-center gap-4">
            <button className="flex items-center gap-2 rounded-full bg-[#C5FF00] px-8 py-4 font-bold text-black transition-transform hover:scale-105">
              Let's Connect
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black">
                <div className="h-2 w-2 rounded-full bg-[#C5FF00]" />
              </div>
            </button>
          </motion.div>
        </div>

        <div className="relative lg:col-span-5">
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 0.8,
                    delay: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="group relative aspect-square overflow-hidden rounded-3xl bg-gray-200"
            data-parallax-section
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
              alt="Team"
              className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 will-change-transform"
              data-parallax-image
              referrerPolicy="no-referrer"
            />
            <div className="absolute right-6 top-6 flex flex-col gap-3">
              {[Globe, Github, Linkedin, Twitter].map((Icon, i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-colors hover:bg-[#C5FF00]"
                >
                  <Icon size={18} />
                </div>
              ))}
            </div>
            <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 backdrop-blur-sm">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Available for new projects
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, x: 50 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 0.7,
                    delay: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="absolute top-1/2 hidden max-w-[240px] -translate-y-1/2 -right-12 rounded-3xl border border-gray-100 bg-white p-8 shadow-2xl xl:block"
          >
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-gray-400">
              Firm of the Year 2025
            </p>
            <h3 className="mb-4 text-3xl font-bold leading-tight">
              Digital Engineering
            </h3>
            <div className="mb-4 flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?u=${i}`}
                  className="h-10 w-10 rounded-full border-2 border-white"
                />
              ))}
            </div>
            <p className="text-sm font-bold">
              5K+{" "}
              <span className="font-normal text-gray-400">Clients Worldwide</span>
            </p>
            <p className="text-xs text-gray-400">Loved by founders globally</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
