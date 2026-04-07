/// <reference types="vite/client" />

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import appCss from "../index.css?url";
import { cn } from "@/src/lib/utils";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Nova Dev Team",
      },
      {
        name: "description",
        content:
          "Nova Dev Team builds high-performance digital products with modern engineering and sharp user experience.",
      },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  component: RootComponent,
});

function RootComponent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "/", kind: "route" as const },
    { name: "Works", to: "/works", kind: "route" as const },
    { name: "Services", to: "/#services", kind: "anchor" as const },
    { name: "Blog", to: "/#blog", kind: "anchor" as const },
    { name: "Contact", to: "/#contact", kind: "anchor" as const },
  ];

  return (
    <RootDocument>
      <div className="min-h-screen bg-[#F8F8F8] font-sans text-[#1A1A1A]">
        <nav
          className={cn(
            "fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300",
            scrolled ? "bg-white/80 shadow-sm backdrop-blur-md" : "bg-transparent",
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C5FF00]">
                <div className="h-4 w-4 rotate-45 rounded-sm bg-black" />
              </div>
              <span className="text-xl font-bold tracking-tight">NovaDev</span>
            </Link>

            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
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
                )
              ))}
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
              className="p-2 md:hidden"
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
                {navLinks.map((link) => (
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
                  )
                ))}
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

        <main>
          <Outlet />
        </main>

        <footer className="border-t border-gray-100 bg-white px-6 pb-12 pt-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-24 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
              <div className="col-span-1 md:col-span-2">
                <h2 className="mb-8 text-5xl font-bold tracking-tighter md:text-7xl">
                  Let's Work <span className="text-gray-400">Together</span>
                </h2>
                <div className="flex max-w-md flex-col gap-4">
                  <p className="text-sm text-gray-500">Subscribe for Updates</p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 rounded-full border-none bg-gray-50 px-6 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C5FF00]"
                    />
                    <button className="rounded-full bg-black px-8 py-3 text-sm font-medium text-white">
                      Send
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-50">
                    <Phone size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Call Today</p>
                    <p className="text-sm font-bold">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-50">
                    <Mail size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Email me</p>
                    <p className="text-sm font-bold">hello@novadev.team</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-50">
                    <MapPin size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Office location</p>
                    <p className="text-sm font-bold">London, United Kingdom</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-gray-400 transition-colors hover:text-black">
                    Facebook
                  </a>
                  <a href="#" className="text-gray-400 transition-colors hover:text-black">
                    Instagram
                  </a>
                  <a href="#" className="text-gray-400 transition-colors hover:text-black">
                    LinkedIn
                  </a>
                  <a href="#" className="text-gray-400 transition-colors hover:text-black">
                    Dribbble
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-6 border-t border-gray-100 pt-12 md:flex-row">
              <div className="flex gap-6 text-xs text-gray-400">
                <a href="#">License</a>
                <a href="#">Style guide</a>
                <a href="#">ChangeLog</a>
                <a href="#">404</a>
                <a href="#">Instructions</a>
              </div>
              <p className="text-xs text-gray-400">
                Copyright novadev.team. Designed by Nova Flow. License powered by
                Webflow.
              </p>
            </div>
          </div>
        </footer>

        <TanStackRouterDevtools />
      </div>
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>{children}<Scripts /></body>
    </html>
  );
}
