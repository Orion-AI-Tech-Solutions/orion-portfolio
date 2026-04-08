import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { motion } from "motion/react";

import { useHomeMotion } from "../context/HomeMotionProvider";

export function AboutSection() {
  const { sectionReveal, getRevealProps } = useHomeMotion();

  return (
    <motion.section id="about" className="mb-32 px-6" {...sectionReveal}>
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-24 lg:grid-cols-2">
          <motion.div {...getRevealProps()}>
            <h2 className="mb-8 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              We're Luminara, a software team with a passion for turning ideas
              into
              <span className="text-gray-400">
                {" "}
                intuitive, user-first experiences.
              </span>
            </h2>
            <div className="mb-12 flex flex-wrap gap-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                  <Phone size={20} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Call Today</p>
                  <p className="text-sm font-bold">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                  <Mail size={20} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Email me</p>
                  <p className="text-sm font-bold">hello@novadev.team</p>
                </div>
              </div>
            </div>
            <Link
              to="/works"
              className="inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 font-bold text-white transition-all hover:bg-black/80"
            >
              Explore Our Work
              <ArrowUpRight size={20} className="text-[#C5FF00]" />
            </Link>
          </motion.div>
          <motion.div
            className="grid grid-cols-2 gap-6"
            {...getRevealProps(0.08)}
          >
            <div
              className="aspect-[4/5] overflow-hidden rounded-3xl bg-gray-200"
              data-parallax-section
            >
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
                className="h-full w-full object-cover grayscale will-change-transform"
                data-parallax-image
              />
            </div>
            <div
              className="mt-12 aspect-[4/5] overflow-hidden rounded-3xl bg-gray-200"
              data-parallax-section
              data-float-y="-18"
            >
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
                className="h-full w-full object-cover grayscale will-change-transform"
                data-parallax-image
              />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
