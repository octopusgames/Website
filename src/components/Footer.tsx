import React from "react";
import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";
import { OctopusLogo } from "./OctopusLogo";
import { SocialLinksRow } from "./SocialLinksRow";
import { STUDIO_INFO } from "@/data/studio";

const FOOTER_COLUMNS = [
  {
    title: "Games",
    links: [
      { label: "Octa Color : Sort Puzzle", href: "/games/octa-color-sort-puzzle" },
      { label: "Octa Arrow : Sort Puzzle", href: "/games/octa-arrow-sort-puzzle" },
      { label: "Octa Block : Board Game", href: "/games/octa-block-board-game" },
      { label: "Snake Hunter: Hunting Game", href: "/games/snake-hunter-hunting-game" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Company", href: "/company" },
      { label: "About Us", href: "/about" },
      { label: "Studio Updates", href: "/updates" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Delete Your Data", href: "/delete-data" },
      { label: "Ad-Free Charter", href: "/company#charter" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      data-snap-section
      id="site-footer"
      className="border-t border-white/[0.08] bg-[#05080c]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <OctopusLogo size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {STUDIO_INFO.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                100% Ad-Free
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                16+ Audience Focus
              </span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>{STUDIO_INFO.email}</span>
              </a>
              <SocialLinksRow />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-display text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {STUDIO_INFO.copyrightYear} {STUDIO_INFO.name}. All rights reserved.
          </p>
          <p className="text-slate-400">
            Crafted for players aged 16+ · Zero in-game ads or third-party ad networks.
          </p>
        </div>
      </div>
    </footer>
  );
}
