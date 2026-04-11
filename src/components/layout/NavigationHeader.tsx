import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/src/components/common";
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
          "fixed left-0 right-0 top-0 z-50 px-6 py-4 transition-all duration-300",
          scrolled
            ? "bg-background/85 shadow-[0_10px_30px_rgba(15,17,19,0.08)] backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-foreground">
            <div className="flex size-8 items-center justify-center rounded-full">
              {/* <div className="h-4 w-4 rotate-45 rounded-sm bg-primary-foreground" /> */}
              {/* brand logo */}
              <img src="/images/orion.png" alt="" />
            </div>
            <span className="text-xl font-bold tracking-tight">Orion</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) =>
              link.kind === "route" ? (
                <Link
                  key={link.name}
                  to={link.to}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                  activeProps={{ className: "text-foreground" }}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.to}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.name}
                </a>
              ),
            )}
            <ThemeToggle />
            <a
              href="/#contact"
              className="flex min-h-11 items-center gap-2 rounded-full  bg-linear-to-t from-blue to-primary px-6 py-2.5 text-sm font-medium text-background transition-colors hover:opacity-90"
            >
              Contact Now
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm transition-colors hover:bg-card"
              aria-expanded={isMenuOpen}
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background px-6 pt-24 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <div className="flex justify-end">
                <ThemeToggle />
              </div>
              {navLinks.map((link) =>
                link.kind === "route" ? (
                  <Link
                    key={link.name}
                    to={link.to}
                    className="text-2xl font-bold text-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.to}
                    className="text-2xl font-bold text-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ),
              )}
              <a
                href="/#contact"
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-foreground px-8 py-4 text-center text-lg font-bold text-background"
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
