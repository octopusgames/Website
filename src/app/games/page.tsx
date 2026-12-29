import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { GAMES_CATALOG, FUTURE_CATALOG_SLOT } from "@/data/games";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import { STUDIO_INFO } from "@/data/studio";

export const metadata: Metadata = {
  title: "Games",
  description: `Explore the ${STUDIO_INFO.name} catalog—ad-free tactile puzzles built for players aged 16+, with minimal data collection and no data selling.`,
};

export default function GamesCatalogPage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Octopus Games Catalog
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Focused craftsmanship, one thoughtful release at a time.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We do not pad our catalog with rushed clones. Every release
            receives our full engineering and visual polish—crafted as an
            ad-free experience built for players aged 16 and above, with minimal
            data collection and no data selling.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-8">
          {GAMES_CATALOG.map((game) => (
            <article
              key={game.slug}
              className="overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-[#0e1722] via-[#0b1118] to-[#070b10] p-7 sm:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {game.status === "Coming Soon" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 font-mono text-xs font-semibold text-amber-200">
                        <Clock className="h-3.5 w-3.5 text-amber-300" />
                        {game.status}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200">
                      <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                      {game.monetization}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200">
                      <UserCheck className="h-3.5 w-3.5 text-cyan-400" />
                      {game.ageRating} Focus
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200">
                      <Lock className="h-3.5 w-3.5 text-cyan-400" />
                      {game.signInLabel ?? "Play Games Login"}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">
                    {game.title}
                  </h2>
                  <p className="mt-2 font-mono text-xs tracking-wider text-cyan-300 uppercase">
                    {game.genre}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    {game.heroSummary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {game.playStoreUrl && (
                      <GooglePlayBadge href={game.playStoreUrl} external />
                    )}
                    <Link
                      href={`/games/${game.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3 text-sm font-bold text-[#051016] transition-transform hover:scale-[1.02]"
                    >
                      <span>Open Game Details</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.07]"
                    >
                      <span>Send Player Feedback</span>
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#060a0f]/80 p-6 lg:col-span-5">
                  <h3 className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                    Release Specifications
                  </h3>
                  <dl className="mt-4 divide-y divide-white/[0.07]">
                    {game.technicalSpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between gap-4 py-3 text-sm"
                      >
                        <dt className="text-slate-400">{spec.label}</dt>
                        <dd className="text-right font-medium text-white">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex items-center gap-2 text-xs text-cyan-300">
                    <Smartphone className="h-4 w-4" />
                    <span>Primary launch target: {game.platforms.join(", ")}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Honest Future Catalog Expansion Slot */}
          <div className="rounded-3xl border border-dashed border-white/15 bg-[#0a1017] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {FUTURE_CATALOG_SLOT.label}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  {FUTURE_CATALOG_SLOT.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {FUTURE_CATALOG_SLOT.description}
                </p>
              </div>
              <Link
                href="/updates"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.09]"
              >
                <span>Follow Studio Roadmap</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
