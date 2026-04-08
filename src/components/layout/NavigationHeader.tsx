import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/src/lib/utils";

const navLinks = [
  { name: "Home", to: "/", kind: "route" as const },
  { name: "Works", to: "/works", kind: "route" as const },
  { name: "Services", to: "/services", kind: "route" as const },
  { name: "Blog", to: "/#blog", kind: "anchor" as const },
  { name: "Contact", to: "/#contact", kind: "anchor" as const },
];

export function NavigationHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300",
          scrolled
            ? "bg-white/80 shadow-sm backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C5FF00]">
              <div className="h-4 w-4 rotate-45 rounded-sm bg-black" />
            </div>
            <span className="text-xl font-bold tracking-tight">Luminara</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) =>
              link.kind === "route" ? (
                <Link
                  key={link.name}
                  to={link.to}
                  className="text-sm font-medium transition-colors hover:text-[#C5FF00]"
                  activeProps={{ className: "text-[#1A1A1A]" }}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.to}
                  className="text-sm font-medium transition-colors hover:text-[#C5FF00]"
                >
                  {link.name}
                </a>
              ),
            )}
            <a
              href="/#contact"
              className="flex items-center gap-2 rounded-full bg-black px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-black/80"
            >
              Contact Now
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C5FF00]">
                <div className="h-2 w-2 rounded-full bg-black" />
              </div>
            </a>
          </div>

          <button
            type="button"
            className="p-2 md:hidden"
            aria-expanded={isMenuOpen}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white px-6 pt-24 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) =>
                link.kind === "route" ? (
                  <Link
                    key={link.name}
                    to={link.to}
                    className="text-2xl font-bold"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.to}
                    className="text-2xl font-bold"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ),
              )}
              <a
                href="/#contact"
                className="w-full rounded-full bg-black px-8 py-4 text-center text-lg font-bold text-white"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
