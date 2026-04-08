import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useRef } from "react";

import type { HomeMotionContextValue } from "./types";
import { useReducedMotion } from "motion/react";
import gsap from "gsap";

const HomeMotionContext = createContext<HomeMotionContextValue | null>(null);

export function HomeMotionProvider({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (!rootRef.current || shouldReduceMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 768px)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-parallax-image]")
          .forEach((element, index) => {
            gsap.fromTo(
              element,
              {
                yPercent: index % 2 === 0 ? -7 : -4,
                scale: 1.08,
              },
              {
                yPercent: index % 2 === 0 ? 7 : 4,
                ease: "none",
                scrollTrigger: {
                  trigger:
                    element.closest("[data-parallax-section]") ??
                    element.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

        gsap.utils.toArray<HTMLElement>("[data-float-y]").forEach((element) => {
          const distance = Number(element.dataset.floatY ?? 24);

          gsap.to(element, {
            y: distance,
            ease: "none",
            scrollTrigger: {
              trigger: element.closest("section") ?? element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });

      return () => media.revert();
    }, rootRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const sectionReveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.16 },
        transition: {
          duration: 0.72,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

  const getRevealProps = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: {
            duration: 0.64,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  const getHeroProps = (delay = 0, y = 20) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.72,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  const motionContextValue = {
    shouldReduceMotion,
    sectionReveal,
    getRevealProps,
    getHeroProps,
  };

  return (
    <HomeMotionContext.Provider value={motionContextValue}>
      <div ref={rootRef}>{children}</div>
    </HomeMotionContext.Provider>
  );
}

export function useHomeMotion() {
  const context = useContext(HomeMotionContext);

  if (!context) {
    throw new Error("useHomeMotion must be used within HomeMotionProvider");
  }

  return context;
}
