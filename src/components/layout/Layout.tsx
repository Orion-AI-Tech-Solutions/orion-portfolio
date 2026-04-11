import type { ReactNode } from "react";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { Mail, MapPin, Phone } from "lucide-react";

import { NavigationHeader } from "./NavigationHeader";

export function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <NavigationHeader />

      <main>{children}</main>

      <footer className="border-t border-border bg-card px-6 pb-12 pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-24 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="col-span-1 md:col-span-2">
              <h2 className="mb-8 text-5xl font-bold tracking-tighter md:text-7xl">
                Let's Work <span className="text-muted-foreground">Together</span>
              </h2>
              <div className="flex max-w-md flex-col gap-4">
                <p className="text-sm text-muted-foreground">
                  Subscribe for Updates
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 rounded-full border border-border bg-muted px-6 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/45"
                  />
                  <button className="rounded-full bg-foreground px-8 py-3 text-sm font-medium text-background transition-colors hover:opacity-90">
                    Send
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <Phone size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Call Today</p>
                  <p className="text-sm font-bold">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <Mail size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email me</p>
                  <p className="text-sm font-bold">hello@novadev.team</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <MapPin size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    Office location
                  </p>
                  <p className="text-sm font-bold">London, United Kingdom</p>
                </div>
              </div>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Facebook
                </a>
                <a
                  href="#"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Dribbble
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-6 border-t border-border pt-12 md:flex-row">
            <div className="flex gap-6 text-xs text-muted-foreground">
              <a href="#">License</a>
              <a href="#">Style guide</a>
              <a href="#">ChangeLog</a>
              <a href="#">404</a>
              <a href="#">Instructions</a>
            </div>
            <p className="text-xs text-muted-foreground">
              Copyright novadev.team. Designed by Nova Flow. License powered by
              Webflow.
            </p>
          </div>
        </div>
      </footer>

      <TanStackRouterDevtools />
    </div>
  );
}
