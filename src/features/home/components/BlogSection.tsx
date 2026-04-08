import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

const posts = [
  {
    title: "How to Create a Stunning Digital Portfolio with NovaPersona",
    date: "August 28, 2025",
    category: "Graphic Design",
    image:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Boost Your Freelance Career with a Professional Webflow Portfolio",
    date: "August 28, 2025",
    category: "Branding Design",
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "5 Key Features Every Modern Portfolio Template Should Have",
    date: "August 28, 2025",
    category: "UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
  },
];

export function BlogSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section id="blog" className="mb-32 px-6" {...sectionReveal}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-16 flex items-end justify-between"
          {...getRevealProps()}
        >
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#C5FF00]" />
              <span className="text-xs font-bold uppercase tracking-widest">
                Blog & Article
              </span>
            </div>
            <h2 className="text-5xl font-bold tracking-tight">
              Resources & <span className="text-gray-400">Guides</span>
            </h2>
            <p className="mt-4 text-gray-500">
              Discover expert tips and step-by-step guides to help you learn,
              grow, and create with confidence.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              className="group cursor-pointer"
              {...getRevealProps(i * 0.08)}
            >
              <div
                className="mb-6 aspect-video overflow-hidden rounded-3xl bg-gray-100"
                data-parallax-section
              >
                <img
                  src={post.image}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 will-change-transform"
                  data-parallax-image
                />
              </div>
              <div className="mb-4 flex items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  {post.category}
                </span>
                <div className="h-1 w-1 rounded-full bg-gray-300" />
                <span className="text-xs text-gray-400">{post.date}</span>
              </div>
              <h4 className="text-xl font-bold leading-tight transition-colors group-hover:text-[#C5FF00]">
                {post.title}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
