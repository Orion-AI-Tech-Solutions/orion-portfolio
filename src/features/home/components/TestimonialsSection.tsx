import { MessageSquare } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

const testimonials = [
  {
    name: "Sarah L.",
    role: "Founder of Lumovia",
    text: "Luminara transformed our vision into a high-performance reality. Their technical expertise is unmatched.",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    name: "Maya K.",
    role: "CEO of Nexora Systems",
    text: "The most professional development team we have worked with. They delivered ahead of schedule and exceeded expectations.",
    avatar: "https://i.pravatar.cc/150?u=maya",
  },
  {
    name: "James R.",
    role: "CTO of Orbit Studio",
    text: "Their cloud architecture solutions saved us 40% in infrastructure costs while increasing speed by 2x.",
    avatar: "https://i.pravatar.cc/150?u=james",
  },
];

export function TestimonialsSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section
      className="mb-32 overflow-hidden bg-gray-50 px-6 py-32"
      {...sectionReveal}
    >
      <div className="mx-auto max-w-7xl">
        <motion.div className="mb-16 text-center" {...getRevealProps()}>
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#C5FF00]" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Testimonial
            </span>
          </div>
          <h2 className="text-5xl font-bold tracking-tight">
            Client <span className="text-gray-400">Testimonial</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="relative rounded-[40px] border border-gray-100 bg-white p-12"
              {...getRevealProps(i * 0.08)}
            >
              <MessageSquare className="mb-8 text-[#C5FF00]" size={40} />
              <p className="mb-8 text-lg italic text-gray-600">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} className="h-12 w-12 rounded-full" />
                <div>
                  <h5 className="font-bold">{t.name}</h5>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
