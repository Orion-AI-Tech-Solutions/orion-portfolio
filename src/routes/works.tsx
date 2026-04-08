import { Link, createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Clock3,
  Code2,
  Layers3,
  Rocket,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Route = createFileRoute("/works")({
  head: () => ({
    meta: [
      {
        title: "Works | Nova Dev Team",
      },
      {
        name: "description",
        content:
          "Selected Nova Dev Team projects across product design, full-stack delivery, mobile engineering, and cloud platforms.",
      },
    ],
  }),
  component: WorksPage,
});

function WorksPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const projects = [
    {
      title: "Nova Pulse",
      client: "Lumovia Life",
      category: "Platform rebuild",
      period: "14 weeks",
      summary:
        "Reframed an acquisition-heavy wellness platform around conversion clarity, faster dashboard rendering, and lower infrastructure cost.",
      outcome: "+38% signups, 2.1x faster dashboard load",
      stack: ["React", "TanStack Start", "PostgreSQL", "AWS"],
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Pixel Drift",
      client: "Ser Wellness",
      category: "Mobile product launch",
      period: "10 weeks",
      summary:
        "Built a cross-platform launch release with onboarding recovery flows, motion polish, and a cleaner subscription funnel.",
      outcome: "4.8 app rating, 31% better trial activation",
      stack: ["React Native", "Node.js", "Stripe", "Expo"],
      image:
        "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Motion Echo",
      client: "Elivara Natu",
      category: "Cloud migration",
      period: "18 weeks",
      summary:
        "Migrated a fragmented internal toolchain into a stable multi-service platform with observability, auth hardening, and simpler deployments.",
      outcome: "40% lower infra spend, 67% faster release cycle",
      stack: ["TypeScript", "Docker", "Terraform", "GCP"],
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Fusion Frame",
      client: "Nuvoria Balance",
      category: "Commerce experience",
      period: "12 weeks",
      summary:
        "Redesigned a product discovery and checkout journey to reduce hesitation, tighten merchandising, and simplify operations.",
      outcome: "+22% checkout conversion, 19% higher AOV",
      stack: ["React", "Shopify", "Node.js", "Contentful"],
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const principles = [
    {
      title: "Product direction before visuals",
      detail:
        "Each engagement starts with the primary user move, the blocked metric, and the decision path that needs to get shorter.",
      icon: Layers3,
    },
    {
      title: "Shipping systems, not screens",
      detail:
        "We deliver the UI, the data model, and the operating rhythm required to keep the product moving after launch.",
      icon: Code2,
    },
    {
      title: "Performance as a product feature",
      detail:
        "Responsiveness, resilience, and maintenance cost are treated as visible customer outcomes rather than backend concerns.",
      icon: Rocket,
    },
  ];

  const ledger = [
    {
      label: "Typical engagement",
      value: "8 to 18 weeks",
      icon: Clock3,
    },
    {
      label: "Delivery lanes",
      value: "Web, mobile, cloud, design systems",
      icon: Smartphone,
    },
    {
      label: "Focus metrics",
      value: "Conversion, speed, retention, operating cost",
      icon: ChartNoAxesCombined,
    },
    {
      label: "Default standard",
      value: "Accessible UI, typed architecture, reviewable handoff",
      icon: ShieldCheck,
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
                    element.closest("[data-project-row]") ?? element.parentElement,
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
              y: index % 2 === 0 ? -16 : 16,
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
          .toArray<HTMLElement>("[data-principle-row]")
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
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-gray-200 pb-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
          <motion.div className="space-y-6" {...getRevealProps()}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gray-500">
              Selected Works
            </p>
            <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
              Products shaped around traction, not presentation.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              A focused view of recent Nova Dev Team work across platform
              rebuilds, mobile launches, infrastructure migrations, and commerce
              optimization.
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
            className="mb-8 flex items-center justify-between gap-6 border-b border-gray-200 pb-5"
            {...getRevealProps()}
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Recent delivery highlights
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-600">
                Projects are listed the way we run them: clear scope, concrete
                outcomes, and enough implementation detail to show the work.
              </p>
            </div>
          </motion.div>

          <div className="space-y-16">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                data-project-row
                className="grid gap-8 border-b border-gray-200 pb-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
                {...getRevealProps(index * 0.08)}
              >
                <motion.div
                  className={index % 2 === 1 ? "lg:order-2" : ""}
                  {...getRevealProps(0.06 + index * 0.08)}
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#E9E9E6]">
                    <img
                      data-parallax-image
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover grayscale will-change-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </motion.div>

                <motion.div
                  className={`grid gap-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                  {...getRevealProps(0.1 + index * 0.08)}
                >
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                    <span className="font-semibold text-[#1A1A1A]">
                      {project.client}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-gray-300" />
                    <span>{project.category}</span>
                    <span className="h-1 w-1 rounded-full bg-gray-300" />
                    <span>{project.period}</span>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold tracking-tight md:text-4xl">
                      {project.title}
                    </h3>
                    <p className="max-w-xl text-base leading-8 text-gray-600">
                      {project.summary}
                    </p>
                  </div>

                  <div className="grid gap-3 border-y border-gray-200 py-5 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                      Outcome
                    </p>
                    <p className="text-sm font-medium leading-7 text-[#1A1A1A]">
                      {project.outcome}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                      Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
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
              How we work
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Delivery stays sharp when decisions stay visible.
            </h2>
          </motion.div>
          <div className="space-y-8">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                data-principle-row
                className="grid gap-4 border-b border-white/10 pb-8 sm:grid-cols-[52px_minmax(0,1fr)]"
                {...getRevealProps(index * 0.08)}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <principle.icon size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{principle.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-white/70">
                    {principle.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="px-6 py-20" {...sectionReveal}>
        <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-gray-200 pt-10 md:flex-row md:items-end md:justify-between">
          <motion.div className="max-w-2xl" {...getRevealProps()}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gray-500">
              Next project
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Have a product that needs clearer momentum?
            </h2>
            <p className="mt-4 text-base leading-8 text-gray-600">
              We scope around delivery constraints early, then build the
              product, frontend, and supporting system with the same level of
              rigor.
            </p>
          </motion.div>
          <motion.div
            className="flex flex-col gap-3 sm:flex-row"
            {...getRevealProps(0.1)}
          >
            <a
              href="/#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
            >
              Start a conversation
              <ArrowUpRight size={18} className="text-[#C5FF00]" />
            </a>
            <Link
              to="/"
              hash="works"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-white"
            >
              Browse featured work
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
