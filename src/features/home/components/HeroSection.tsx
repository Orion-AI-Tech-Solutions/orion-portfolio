import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Github, Mail } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";
import { ConstellationBackground } from "./ConstellationBackground";

const socialLinks = [
  {
    href: "https://facebook.com/orion",
    label: "Orion on Facebook",
    icon: Facebook,
  },
  {
    href: "https://github.com/orion",
    label: "Orion on GitHub",
    icon: Github,
  },
  {
    href: "mailto:hello@orion.dev",
    label: "Email Orion",
    icon: Mail,
  },
] as const;

const studioAvatars = [
  { initials: "PM", className: "bg-[#232326] text-white" },
  { initials: "UX", className: "bg-[#dbe4ef] text-[#111111]" },
  { initials: "FE", className: "bg-[#c6f36a] text-[#111111]" },
  { initials: "BE", className: "bg-[#d6d6db] text-[#111111]" },
] as const;

export function HeroSection() {
  const { getHeroProps, shouldReduceMotion } = useHomeMotion();

  return (
    <section className="relative mb-32 overflow-hidden px-6 pt-4">
      <ConstellationBackground />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-3 lg:items-center xl:gap-8">
        <div className="w-full max-w-xl text-start lg:max-w-none">
          <motion.p
            {...getHeroProps()}
            className="text-[1.5rem] leading-none tracking-tight text-foreground/80 md:text-[2rem]"
          >
            Hi, we are
          </motion.p>
          <motion.h1
            {...getHeroProps(0.1)}
            className="mt-1 h-fit font-medium text-[4.4rem] text-start tracking-tight text-foreground md:text-[6rem] "
          >
            <div className="flex gap-5 items-center">
              <span className=" h-fit">Orion</span>
              <div className="size-20">
                <img src="/images/orion.png" className="" alt="" />
              </div>
            </div>
          </motion.h1>
          <motion.p
            {...getHeroProps(0.18)}
            className="mt-3 text-[1.35rem] leading-none tracking-tight text-muted-foreground md:text-[1.7rem]"
          >
            AI and software solutions
          </motion.p>
          <motion.p
            {...getHeroProps(0.24)}
            className="mt-10 max-w-md text-lg leading-8 text-muted-foreground"
          >
            Orion helps teams launch, rebuild, and stabilize digital products
            with design and engineering working as one system.
          </motion.p>
          <motion.div {...getHeroProps(0.32)} className="mt-12">
            <Link
              to="/services"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gray-800 hover:bg-gray-700 text-white from-blue to-primary px-7 py-3 text-base font-bold dark:bg-linear-to-t dark:text-primary-foreground transition-colors hover:dark:bg-primary/90"
            >
              Let&apos;s connect
              <span className="flex h-11 w-11 items-center justify-center rounded-full dark:bg-black/75 dark:text-white bg-white text-gray-900">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 0.78,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className="relative flex w-full justify-center"
        >
          <div className="mx-auto w-full max-w-[29rem] rounded-[2rem] border border-border bg-card p-4 shadow-[0_18px_40px_rgba(17,17,17,0.06)] sm:p-5">
            <div
              className="relative overflow-hidden rounded-[1.5rem] bg-muted"
              data-parallax-section
            >
              <img
                src="/images/team.avif"
                alt="Orion team"
                className="h-[520px] w-full object-cover object-center will-change-transform sm:h-[560px]"
                data-parallax-image
              />
              <div className="absolute right-5 top-7 flex flex-col items-center gap-3">
                <span className="h-12 w-px bg-white/65" aria-hidden="true" />
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-[#8f9399]/92 text-white backdrop-blur-sm transition-colors hover:bg-[#74787d]"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 px-6 pb-2 pt-5 text-foreground">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <p className="text-[1.05rem] leading-none">
                Available for new projects
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, x: 20 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 0.72,
                  delay: 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className="w-full self-center"
        >
          <div className="border-l border-border pl-4">
            <p className="max-w-[220px] text-[0.95rem] leading-8 text-muted-foreground">
              Trusted by fast-moving teams shipping product, platform, and AI
              work.
            </p>
          </div>
          <div className="mt-10">
            <h2 className=" leading-[0.9] tracking-tight text-foreground xl:text-4xl text-lg md:text-xl">
              Automation
              <br />
              <span className="text-muted-foreground">Builders</span>
            </h2>
          </div>
          <div className="mt-12 flex items-center">
            <div className="flex -space-x-3">
              {studioAvatars.map((avatar) => (
                <div
                  key={avatar.initials}
                  aria-hidden="true"
                  className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-background text-[0.68rem] font-semibold tracking-[0.18em] ${avatar.className}`}
                >
                  {avatar.initials}
                </div>
              ))}
            </div>
            <div className="ml-3 flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background">
              98%
            </div>
          </div>
          <div className="mt-8 max-w-[240px]">
            <p className="text-[2.65rem] font-semibold leading-none tracking-tight text-foreground">
              5K
              <span className="ml-1 text-[1rem] font-normal text-muted-foreground">
                clients worldwide
              </span>
            </p>
            <p className="mt-2 text-[1rem] leading-7 text-foreground">
              Loved by founders globally
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
