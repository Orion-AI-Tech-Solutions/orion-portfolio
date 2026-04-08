import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

const works = [
  {
    title: "Nova Pulse",
    category: "Web Development",
    client: "Lumovia Life",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Pixel Drift",
    category: "Mobile App",
    client: "Ser Wellness",
    image:
      "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Motion Echo",
    category: "Cloud Platform",
    client: "Elivara Natu",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Fusion Frame",
    category: "E-commerce",
    client: "Nuvoria Balance",
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
  },
];

export function WorksGridSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section id="works" className="mb-32 px-6" {...sectionReveal}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-16 flex items-end justify-between"
          {...getRevealProps()}
        >
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#C5FF00]" />
              <span className="text-xs font-bold uppercase tracking-widest">
                Featured Project
              </span>
            </div>
            <h2 className="text-5xl font-bold tracking-tight">
              Recent <span className="text-gray-400">Works</span>
            </h2>
            <p className="mt-4 text-gray-500">
              Combining innovation, strategy, and design to craft powerful
              experiences.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {works.map((work, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              {...getRevealProps(i * 0.08)}
              className="group cursor-pointer"
            >
              <div
                className="mb-6 aspect-[4/3] overflow-hidden rounded-3xl bg-gray-100"
                data-parallax-section
              >
                <img
                  src={work.image}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 will-change-transform"
                  data-parallax-image
                />
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="mb-1 text-2xl font-bold">{work.title}</h4>
                  <p className="text-sm text-gray-400">
                    {work.client} - {work.category}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-[#C5FF00]">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 flex justify-center"
          {...getRevealProps(0.12)}
        >
          <Link
            to="/works"
            className="inline-flex items-center gap-2 rounded-full bg-black px-12 py-4 font-bold text-white"
          >
            See Our Works
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C5FF00]">
              <div className="h-2 w-2 rounded-full bg-black" />
            </div>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
