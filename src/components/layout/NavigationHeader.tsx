import { Link, useRouterState } from "@tanstack/react-router";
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
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isHomePage = pathname === "/";
  const isTransparent = isHomePage && !scrolled && !isMenuOpen;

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
          isTransparent
            ? "bg-transparent"
            : scrolled
              ? "bg-background/85 shadow-[0_10px_30px_rgba(15,17,19,0.08)] backdrop-blur-md"
              : "bg-background/95 shadow-[0_10px_30px_rgba(15,17,19,0.04)]",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            to="/"
            className={cn(
              "flex items-center gap-2 transition-opacity hover:opacity-90",
              isTransparent ? "text-gray-900" : "text-foreground",
            )}
          >
            <div className="w-52">
              <img src="/images/Orion-logo.png" alt="" />
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) =>
              link.kind === "route" ? (
                <Link
                  key={link.name}
                  to={link.to}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isTransparent
                      ? "text-gray-900 hover:text-white"
                      : "text-muted-foreground hover:text-primary",
                  )}
                  activeProps={{
                    className: isTransparent ? "text-gray-900" : "text-foreground",
                  }}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.to}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isTransparent
                      ? "text-text-gray-900 hover:text-white"
                      : "text-muted-foreground hover:text-primary",
                  )}
                >
                  {link.name}
                </a>
              ),
            )}
            <ThemeToggle
              className={cn(
                isTransparent &&
                "border-white/20 bg-black/20 text-gray-900 hover:bg-black/30",
              )}
            />
            <a
              href="/#contact"
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-colors",
                isTransparent
                  ? "border border-white/20 bg-white/10 text-gray-900 backdrop-blur-sm hover:bg-white/16"
                  : "bg-primary text-primary-foreground hover:opacity-90",
              )}
            >
              Contact Now
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle
              className={cn(
                isTransparent &&
                "border-white/20 bg-black/20 text-white hover:bg-black/30",
              )}
            />
            <button
              type="button"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition-colors",
                isTransparent
                  ? "border-white/20 bg-black/20 text-white hover:bg-black/30"
                  : "border-border bg-background/85 text-foreground hover:bg-card",
              )}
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
