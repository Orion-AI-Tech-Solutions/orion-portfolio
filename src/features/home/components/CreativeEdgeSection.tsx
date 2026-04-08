import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

const skills = [
  {
    title: "Full-Stack Architecture",
    tags: ["React", "Node.js", "PostgreSQL", "Redis"],
    desc: "Focused on creating intuitive, user-centered designs backed by research, testing, and strong visual logic.",
  },
  {
    title: "Cloud Engineering",
    tags: ["AWS", "Docker", "Kubernetes", "Terraform"],
    desc: "Designing scalable infrastructure that handles millions of requests with zero downtime.",
  },
  {
    title: "Mobile Innovation",
    tags: ["React Native", "Swift", "Kotlin", "Flutter"],
    desc: "Crafting seamless mobile experiences that feel native on every device.",
  },
];

export function CreativeEdgeSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section className="mb-32 px-6" {...sectionReveal}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-4 flex items-center justify-center gap-2"
          {...getRevealProps()}
        >
          <div className="h-2 w-2 rounded-full bg-[#C5FF00]" />
          <span className="text-xs font-bold uppercase tracking-widest">
            Creative Edge
          </span>
        </motion.div>
        <motion.h2
          className="mb-16 text-center text-5xl font-bold tracking-tight"
          {...getRevealProps(0.06)}
        >
          Our <span className="text-gray-400">Creative</span> Edge
        </motion.h2>

        <div className="grid grid-cols-1 items-center gap-24 lg:grid-cols-2">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100"
            data-parallax-section
            {...getRevealProps()}
          >
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
              className="h-full w-full object-cover grayscale will-change-transform"
              data-parallax-image
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>
          <div className="space-y-12">
            {skills.map((skill, i) => (
              <motion.div key={i} className="group" {...getRevealProps(i * 0.08)}>
                <h4 className="mb-4 flex items-center gap-4 text-2xl font-bold">
                  <span className="text-gray-300">0{i + 1}</span>
                  {skill.title}
                </h4>
                <p className="mb-6 text-gray-500">{skill.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-4 py-1.5 text-xs font-bold text-gray-500 transition-colors group-hover:bg-[#C5FF00] group-hover:text-black"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
