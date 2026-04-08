import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { AboutSection } from "../components/AboutSection";
import { AchievementsSection } from "../components/AchievementsSection";
import { BlogSection } from "../components/BlogSection";
import { CaseStudySection } from "../components/CaseStudySection";
import { CreativeEdgeSection } from "../components/CreativeEdgeSection";
import { CtaSection } from "../components/CtaSection";
import { HeroSection } from "../components/HeroSection";
import { ServicesSection } from "../components/ServicesSection";
import { StatsSection } from "../components/StatsSection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { TrustBarSection } from "../components/TrustBarSection";
import { WhyChooseSection } from "../components/WhyChooseSection";
import { WorksGridSection } from "../components/WorksGridSection";
import { HomeMotionProvider } from "../context/HomeMotionProvider";

export function HomePage() {
  return (
    <div className="pt-32">
      <HomeMotionProvider>
        <HeroSection />
        <TrustBarSection />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <WhyChooseSection />
        <WorksGridSection />
        <CaseStudySection />
        <CreativeEdgeSection />
        <TestimonialsSection />
        <AchievementsSection />
        <CtaSection />
        <BlogSection />
      </HomeMotionProvider>
    </div>
  );
}
