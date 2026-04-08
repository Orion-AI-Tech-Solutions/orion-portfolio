import { Zap } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

const achievements = [
  {
    title: "Pixel Nova",
    role: "Senior Engineering Partner",
    year: "2024 | 2025",
    award: "2x Award",
  },
  {
    title: "Designora",
    role: "Technical Consultant",
    year: "2022 | 2023",
    award: "Innovation Award",
  },
  {
    title: "VibeForge",
    role: "Full-Stack Lead",
    year: "2021",
    award: "Best Startup Tech",
  },
  {
    title: "NovaCraft",
    role: "Open Source Contributor",
    year: "2020",
    award: "Community Choice",
  },
];

export function AchievementsSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section className="mb-32 px-6" {...sectionReveal}>
      <div className="mx-auto max-w-7xl">
        <motion.div className="mb-16 text-center" {...getRevealProps()}>
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#C5FF00]" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Award
            </span>
          </div>
          <h2 className="text-5xl font-bold tracking-tight">
            Experience & <span className="text-gray-400">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <motion.div
            className="aspect-video overflow-hidden rounded-3xl bg-gray-100"
            data-parallax-section
            {...getRevealProps()}
          >
            <img
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
              className="h-full w-full object-cover grayscale will-change-transform"
              data-parallax-image
            />
          </motion.div>
          <div className="space-y-6">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-8 transition-colors hover:bg-gray-50"
                {...getRevealProps(i * 0.06)}
              >
                <div className="flex items-center gap-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h5 className="text-xl font-bold">{item.title}</h5>
                    <p className="text-sm text-gray-400">{item.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{item.year}</p>
                  <p className="text-xs font-bold uppercase text-[#C5FF00]">
                    {item.award}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
