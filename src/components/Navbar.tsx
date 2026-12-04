"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { OctopusLogo } from "./OctopusLogo";
import { SocialLinksRow } from "./SocialLinksRow";
import { NAV_LINKS } from "@/data/studio";

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#06090d]/95 md:bg-[#06090d]/85 md:backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          aria-label="Octopus Games Home"
        >
          <OctopusLogo size="md" />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? "bg-white/[0.08] text-cyan-300"
                    : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <SocialLinksRow />
        </div>

        <button
          type="button"
          onClick={() =>
            setOpenPath((prev) => (prev === pathname ? null : pathname))
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/[0.08] bg-[#080d14] px-4 py-5 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-cyan-400/12 text-cyan-300"
                      : "text-slate-200 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.description && (
                    <span className="text-xs text-slate-500">→</span>
                  )}
                </Link>
              );
            })}
            <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-4">
              <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Follow Us
              </span>
              <SocialLinksRow />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
