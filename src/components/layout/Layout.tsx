import type { ReactNode } from "react";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { Mail, MapPin, Phone } from "lucide-react";

import { NavigationHeader } from "./NavigationHeader";

export function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen bg-[#F8F8F8] font-sans text-[#1A1A1A]">
      <NavigationHeader />

      <main>{children}</main>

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
  );
}
