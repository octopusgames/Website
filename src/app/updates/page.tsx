import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { STUDIO_INFO, STUDIO_UPDATES } from "@/data/studio";
import { FUTURE_CATALOG_SLOT } from "@/data/games";

export const metadata: Metadata = {
  title: "Updates",
  description: `Studio updates, Octa Color : Sort Puzzle milestones, and upcoming plans from ${STUDIO_INFO.name}.`,
};

export default function UpdatesPage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Studio Updates & Roadmap
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Honest progress from an independent studio.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Follow our latest milestones for Octa Color : Sort Puzzle, platform polish
            on Android, and our measured approach to future puzzle releases.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-6">
          {STUDIO_UPDATES.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl border border-white/[0.08] bg-[#0b1118] p-7 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {item.date}
                  </span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                  {item.status}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                {item.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {item.summary}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-dashed border-cyan-400/30 bg-cyan-400/[0.05] p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {FUTURE_CATALOG_SLOT.label}
              </span>
              <h2 className="mt-2 font-display text-xl font-bold text-white">
                {FUTURE_CATALOG_SLOT.title}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                {FUTURE_CATALOG_SLOT.description}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-[#051016]"
            >
              <span>Share Feedback</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
