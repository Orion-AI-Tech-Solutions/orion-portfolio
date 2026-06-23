import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Layout,
  Plus,
  Smartphone,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { cn } from "@/src/lib/utils";

import { useHomeMotion } from "../context/HomeMotionProvider";

const services = [
  {
    title: "FULL-STACK DEVELOPMENT",
    description:
      "We build robust, scalable web applications using modern stacks like React, Node.js, and TanStack.",
    icon: <Code2 size={24} />,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "MOBILE ENGINEERING",
    description:
      "Native and cross-platform mobile apps that provide seamless experiences across iOS and Android.",
    icon: <Smartphone size={24} />,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "CLOUD ARCHITECTURE",
    description:
      "Optimizing infrastructure for performance, security, and cost-efficiency using AWS and GCP.",
    icon: <Cpu size={24} />,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "UI/UX ENGINEERING",
    description:
      "Bridging the gap between design and code with high-fidelity, interactive user interfaces.",
    icon: <Layout size={24} />,
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&w=800&q=80",
  },
];

export function ServicesSection() {
  const [activeService, setActiveService] = useState(0);
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section id="services" className="mb-32 px-6" {...sectionReveal}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-16 flex items-end justify-between"
          {...getRevealProps()}
        >
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-xs font-bold uppercase tracking-widest">
                Services
              </span>
            </div>
            <h2 className="text-5xl font-bold tracking-tight">
              Our <span className="text-gray-400">Services</span>
            </h2>
            <p className="mt-4 text-gray-500">
              Modern, functional engineering that puts users first.
            </p>
          </div>
          <Link
            to="/works"
            className="hidden items-center gap-2 rounded-full bg-black px-8 py-3 text-sm font-bold text-white md:inline-flex"
          >
            View All Works
            <ArrowUpRight size={18} className="text-primary" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col border-t border-gray-100 lg:col-span-7">
            {services.map((service, i) => (
              <motion.div
                key={i}
                className={cn(
                  "group cursor-pointer border-b border-gray-100 py-12 transition-all",
                  activeService === i
                    ? "opacity-100"
                    : "opacity-50 hover:opacity-80",
                )}
                onClick={() => setActiveService(i)}
                {...getRevealProps(i * 0.06)}
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-3xl font-bold tracking-tight transition-transform group-hover:translate-x-2">
                    {service.title}
                  </h3>
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full transition-all",
                      activeService === i
                        ? "rotate-45 bg-primary text-primary-foreground"
                        : "bg-gray-100",
                    )}
                  >
                    <Plus size={20} />
                  </div>
                </div>
                {activeService === i && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="max-w-md text-gray-500"
                  >
                    {service.description}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>
          <motion.div className="lg:col-span-5" {...getRevealProps(0.1)}>
            <div
              className="sticky top-32 aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100"
              data-parallax-section
              data-float-y="20"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeService}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  src={services[activeService].image}
                  className="h-full w-full object-cover grayscale will-change-transform"
                  data-parallax-image
                />
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
