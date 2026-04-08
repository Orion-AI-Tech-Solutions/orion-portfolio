import { CheckCircle2, Rocket, Star, Zap } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/src/lib/utils";

import { useHomeMotion } from "../context/HomeMotionProvider";

export function WhyChooseSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  const items = [
    {
      title: "Ontime Delivery",
      desc: "Crafting visually stunning, user-centered websites tailored to your brand.",
      icon: <Zap />,
    },
    {
      title: "Creative Innovation",
      desc: "Pushing boundaries with unique solutions that set you apart.",
      icon: <Star />,
    },
    {
      title: "Continuous Learning",
      desc: "Staying ahead of the curve with the latest tech and trends.",
      icon: <Rocket />,
    },
    {
      title: "Proven Results",
      desc: "A track record of success across diverse industries.",
      icon: <CheckCircle2 />,
    },
  ];

  return (
    <motion.section className="mb-32 px-6" {...sectionReveal}>
      <motion.div
        className="mx-auto mb-16 max-w-7xl text-center"
        {...getRevealProps()}
      >
        <div className="mb-4 flex items-center justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#C5FF00]" />
          <span className="text-xs font-bold uppercase tracking-widest">
            Why Choose
          </span>
        </div>
        <h2 className="mb-4 text-5xl font-bold tracking-tight">
          Why <span className="text-gray-400">Choose us</span>
        </h2>
        <p className="mx-auto max-w-xl text-gray-500">
          Combining innovation, strategy, and design to craft powerful digital
          experiences that drive real results.
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <motion.div
            key={i}
            className={cn(
              "rounded-3xl border border-gray-100 p-10 transition-all hover:-translate-y-2 hover:shadow-xl",
              i === 0 ? "bg-gray-100" : "bg-white",
            )}
            {...getRevealProps(i * 0.06)}
          >
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
              {item.icon}
            </div>
            <h4 className="mb-4 text-xl font-bold">{item.title}</h4>
            <p className="text-sm leading-relaxed text-gray-500">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
