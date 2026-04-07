import { Link, createFileRoute } from "@tanstack/react-router";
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

  return (
    <div className="bg-[#F8F8F8] pt-28 text-[#1A1A1A]">
      <section className="px-6 pb-20 pt-8">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-gray-200 pb-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gray-500">
              Selected Works
            </p>
            <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
              Products shaped around traction, not presentation.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              A focused view of recent Nova Dev Team work across platform rebuilds,
              mobile launches, infrastructure migrations, and commerce
              optimization.
            </p>
          </div>
          <div className="grid gap-4 self-end sm:grid-cols-2 lg:grid-cols-1">
            {ledger.map((item) => (
              <div
                key={item.label}
                className="flex min-h-16 items-start gap-3 border-b border-gray-200 pb-4"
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between gap-6 border-b border-gray-200 pb-5">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Recent delivery highlights
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-600">
                Projects are listed the way we run them: clear scope, concrete
                outcomes, and enough implementation detail to show the work.
              </p>
            </div>
          </div>

          <div className="space-y-16">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="grid gap-8 border-b border-gray-200 pb-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#E9E9E6]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div
                  className={`grid gap-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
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
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111111] px-6 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
              How we work
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Delivery stays sharp when decisions stay visible.
            </h2>
          </div>
          <div className="space-y-8">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="grid gap-4 border-b border-white/10 pb-8 sm:grid-cols-[52px_minmax(0,1fr)]"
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-gray-200 pt-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gray-500">
              Next project
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Have a product that needs clearer momentum?
            </h2>
            <p className="mt-4 text-base leading-8 text-gray-600">
              We scope around delivery constraints early, then build the product,
              frontend, and supporting system with the same level of rigor.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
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
          </div>
        </div>
      </section>
    </div>
  );
}
