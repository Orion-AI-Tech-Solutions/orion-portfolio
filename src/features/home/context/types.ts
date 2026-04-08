import type { HTMLMotionProps } from "motion/react";

export type MotionPreset = Pick<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "exit" | "whileInView" | "viewport" | "transition"
>;

export type RevealFactory = (delay?: number) => MotionPreset;

export type HeroFactory = (delay?: number, y?: number) => MotionPreset;

export type HomeMotionContextValue = {
  shouldReduceMotion: boolean;
  sectionReveal: MotionPreset;
  getRevealProps: RevealFactory;
  getHeroProps: HeroFactory;
};
