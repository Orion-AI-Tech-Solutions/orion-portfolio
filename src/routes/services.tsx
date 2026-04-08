import { Link, createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Blocks,
  ChartNoAxesCombined,
  Code2,
  Database,
  Gauge,
  Layers3,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title: "Services | Luminara",
      },
      {
        name: "description",
        content:
          "Luminara services across product engineering, mobile delivery, cloud systems, platform modernization, and UX implementation.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const services = [
    {
      title: "Product Engineering",
      label: "Core delivery lane",
      summary:
        "We design and build production web platforms with stronger information hierarchy, faster feedback loops, and cleaner technical foundations.",
      outcome: "Platform rebuilds, customer portals, internal tools, and launch-ready product surfaces.",
      stack: ["React", "TanStack Start", "Node.js", "PostgreSQL"],
      icon: Code2,
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Mobile Delivery",
      label: "Acquisition to retention",
      summary:
        "We ship mobile experiences that reduce onboarding friction, improve release confidence, and support real usage at launch.",
      outcome: "Cross-platform apps, native-feeling flows, subscriptions, and recovery journeys.",
      stack: ["React Native", "Expo", "TypeScript", "Firebase"],
      icon: Blocks,
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Cloud Architecture",
      label: "Performance and resilience",
      summary:
        "We simplify infrastructure around observability, deployment safety, and operating cost so teams can ship without fragile handoffs.",
      outcome: "Cloud migrations, deployment pipelines, monitoring, and security hardening.",
      stack: ["AWS", "Docker", "Terraform", "GCP"],
      icon: Database,
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "UX Implementation",
      label: "Design translated into product",
      summary:
        "We bridge design and engineering with accessible interfaces, durable component systems, and interactions that clarify the product instead of decorating it.",
      outcome: "Design systems, conversion-critical UX, frontend refactors, and product polish passes.",
      stack: ["Figma", "Tailwind", "Accessibility", "Design Systems"],
      icon: Sparkles,
      image:
        "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const ledger = [
    {
      label: "Delivery model",
      value: "Embedded team, scoped around business risk",
      icon: Workflow,
    },
    {
      label: "Typical timeline",
      value: "6 to 18 weeks depending on system depth",
      icon: Gauge,
    },
    {
      label: "Primary metrics",
      value: "Conversion, speed, stability, cost, retention",
      icon: ChartNoAxesCombined,
    },
    {
      label: "Default standard",
      value: "Accessible UI, typed code, reviewable systems",
      icon: ShieldCheck,
    },
  ];

  const process = [
    {
      title: "Scope the real constraint",
      detail:
        "We define where the product is losing time, confidence, or revenue before touching implementation details.",
      icon: Layers3,
    },
    {
      title: "Design the operating shape",
      detail:
        "UX, data structure, and release flow are shaped together so decisions stay connected through delivery.",
      icon: Workflow,
    },
    {
      title: "Build with production pressure in mind",
      detail:
        "Performance, observability, and maintainability are treated as visible product requirements from the start.",
      icon: Rocket,
    },
  ];

  const aboutPoints = [
    {
      title: "Small team, senior execution",
      detail:
        "Luminara stays intentionally lean so strategy, implementation, and QA remain close together.",
    },
    {
      title: "Design and engineering in the same room",
      detail:
        "We work across interface, architecture, and delivery planning rather than handing problems from one lane to another.",
    },
    {
      title: "Clarity over theatre",
      detail:
        "The goal is not to make work look busy. The goal is to reduce hesitation, simplify systems, and ship better outcomes.",
    },
  ];

  useEffect(() => {
    if (!rootRef.current || shouldReduceMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 768px)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-parallax-image]")
          .forEach((element, index) => {
            gsap.fromTo(
              element,
              {
                yPercent: index % 2 === 0 ? -8 : -4,
                scale: 1.08,
              },
              {
                yPercent: index % 2 === 0 ? 8 : 4,
                ease: "none",
                scrollTrigger: {
                  trigger:
                    element.closest("[data-parallax-section]") ??
                    element.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

        gsap.utils
          .toArray<HTMLElement>("[data-ledger-item]")
          .forEach((element, index) => {
            gsap.to(element, {
              y: index % 2 === 0 ? -14 : 14,
              ease: "none",
              scrollTrigger: {
                trigger: rootRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
              },
            });
          });

        gsap.utils
          .toArray<HTMLElement>("[data-process-row]")
          .forEach((element, index) => {
            gsap.to(element, {
              x: index % 2 === 0 ? 14 : -14,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });
      });

      return () => media.revert();
    }, rootRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const sectionReveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.18 },
        transition: {
          duration: 0.72,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

  const getRevealProps = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.64,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <div ref={rootRef} className="bg-[#F8F8F8] pt-28 text-[#1A1A1A]">
      <motion.section className="px-6 pb-20 pt-8" {...sectionReveal}>
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-gray-200 pb-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
          <motion.div className="space-y-6" {...getRevealProps()}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gray-500">
              Services
            </p>
            <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
              Technical delivery shaped around momentum, not noise.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              We help teams launch, rebuild, and stabilize digital products
              across web, mobile, infrastructure, and UX implementation. The
              work is scoped around the constraint that is actually slowing the
              product down.
            </p>
          </motion.div>
          <div className="grid gap-4 self-end sm:grid-cols-2 lg:grid-cols-1">
            {ledger.map((item, index) => (
              <motion.div
                key={item.label}
                data-ledger-item
                className="flex min-h-16 items-start gap-3 border-b border-gray-200 pb-4"
                {...getRevealProps(index * 0.06)}
              >
                <div className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-white ring-1 ring-gray-200">
                  <item.icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium leading-6 text-[#1A1A1A]">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="px-6 pb-24" {...sectionReveal}>
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-8 border-b border-gray-200 pb-5"
            {...getRevealProps()}
          >
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Service lanes built for real product pressure
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-600">
              We structure engagements around what needs to move: adoption,
              system stability, release speed, or a better product surface.
            </p>
          </motion.div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                className="grid gap-8 border-b border-gray-200 pb-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
                {...getRevealProps(index * 0.08)}
              >
                <motion.div
                  className={index % 2 === 1 ? "lg:order-2" : ""}
                  {...getRevealProps(0.06 + index * 0.08)}
                >
                  <div
                    className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#E9E9E6]"
                    data-parallax-section
                  >
                    <img
                      data-parallax-image
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover grayscale will-change-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </motion.div>

                <motion.div
                  className={`grid gap-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                  {...getRevealProps(0.1 + index * 0.08)}
                >
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white ring-1 ring-gray-200">
                      <service.icon size={18} />
                    </div>
                    <span>{service.label}</span>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold tracking-tight md:text-4xl">
                      {service.title}
                    </h3>
                    <p className="max-w-xl text-base leading-8 text-gray-600">
                      {service.summary}
                    </p>
                  </div>

                  <div className="grid gap-3 border-y border-gray-200 py-5 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                      What it covers
                    </p>
                    <p className="text-sm font-medium leading-7 text-[#1A1A1A]">
                      {service.outcome}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                      Typical stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-[#1A1A1A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="bg-[#111111] px-6 py-20 text-white"
        {...sectionReveal}
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <motion.div {...getRevealProps()}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
              Delivery model
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              The process stays legible so the product can move faster.
            </h2>
          </motion.div>
          <div className="space-y-8">
            {process.map((item, index) => (
              <motion.div
                key={item.title}
                data-process-row
                className="grid gap-4 border-b border-white/10 pb-8 sm:grid-cols-[52px_minmax(0,1fr)]"
                {...getRevealProps(index * 0.08)}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <item.icon size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-white/70">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="px-6 py-20" {...sectionReveal}>
        <div className="mx-auto max-w-7xl border-t border-gray-200 pt-12">
          <motion.div
            className="mb-10 max-w-3xl"
            {...getRevealProps()}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gray-500">
              About Luminara
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              We work like a product partner, not a handoff vendor.
            </h2>
            <p className="mt-4 text-base leading-8 text-gray-600">
              Luminara combines frontend implementation, product thinking,
              and technical systems work in one delivery rhythm. That usually
              means fewer translation errors, less coordination drag, and a
              better standard of finish by the time the work ships.
            </p>
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <motion.div
              className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#E9E9E6]"
              data-parallax-section
              {...getRevealProps(0.06)}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Luminara collaboration session"
                className="h-full w-full object-cover grayscale will-change-transform"
                data-parallax-image
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <div className="space-y-8">
              {aboutPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  className="border-b border-gray-200 pb-6"
                  {...getRevealProps(0.08 + index * 0.06)}
                >
                  <h3 className="text-2xl font-bold tracking-tight">
                    {point.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600">
                    {point.detail}
                  </p>
                </motion.div>
              ))}

              <motion.div
                className="flex flex-col gap-3 pt-2 sm:flex-row"
                {...getRevealProps(0.22)}
              >
                <a
                  href="/#contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
                >
                  Start a conversation
                  <ArrowUpRight size={18} className="text-[#C5FF00]" />
                </a>
                <Link
                  to="/works"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-white"
                >
                  Review selected work
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
