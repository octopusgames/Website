import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplets,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { ColorSortInteractiveDemo } from "@/components/ColorSortInteractiveDemo";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import { getFeaturedGame } from "@/data/games";

const game = getFeaturedGame();

export const metadata: Metadata = {
  title: game.title,
  description: game.tagline,
};

export default function ColorSortPuzzlePage() {
  return (
    <div className="bg-[#06090d]">
      {/* Hero */}
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8">
          <Link
            href="/games"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Games Catalog</span>
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 font-mono text-xs font-semibold text-amber-200">
                  <Clock className="h-3.5 w-3.5 text-amber-300" />
                  {game.status}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                  100% Ad-Free
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200">
                  <UserCheck className="h-3.5 w-3.5 text-cyan-400" />
                  16+ Audience
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200">
                  <Lock className="h-3.5 w-3.5 text-cyan-400" />
                  No User Data Taken
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {game.title}
              </h1>
              <p className="mt-2 font-display text-lg text-cyan-300">
                {game.subtitle}
              </p>

              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {game.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <GooglePlayBadge
                  href={game.playStoreUrl || "/contact"}
                  external={Boolean(game.playStoreUrl)}
                />
                <a
                  href="#vessels"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.09]"
                >
                  <span>Explore Vessel Shapes</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ColorSortInteractiveDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Core Overview + Specs */}
      <section className="border-b border-white/[0.08] bg-[#080d14]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                The Experience
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Water sorting refined for calm, adult focus.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
                {game.overview.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-[#0b1118] p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-white">
                  Title Specifications
                </h3>
                <dl className="mt-5 divide-y divide-white/[0.08]">
                  {game.technicalSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <dt className="text-slate-400">{spec.label}</dt>
                      <dd className="text-right font-semibold text-white">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-xs leading-relaxed text-cyan-100">
                  <div className="flex items-center gap-2 font-semibold text-cyan-300">
                    <Smartphone className="h-4 w-4" />
                    <span>Android / Google Play Focus</span>
                  </div>
                  <p className="mt-1.5 text-slate-300">
                    Optimized for crisp touch precision, low battery draw, and
                    smooth 60fps fluid transitions on Android phones and tablets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="border-b border-white/[0.08] bg-[#06090d]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Key Features
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Every detail built around flow state.
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {game.highlights.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-6 transition-colors hover:border-cyan-400/35"
              >
                <CheckCircle2 className="h-5 w-5 text-cyan-400" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Vessel Shapes Showcase */}
      <section
        id="vessels"
        className="border-b border-white/[0.08] bg-[#080d14]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              <Layers className="h-3.5 w-3.5" />
              Vessel Silhouettes & Physics
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Multiple glass vessel shapes designed for tactile clarity.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Different silhouettes change how you read the board visually while
              preserving razor-sharp color boundaries and smooth pouring physics.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {game.vesselShapes.map((shape, idx) => (
              <div
                key={shape.id}
                className="rounded-2xl border border-white/[0.08] bg-[#0c131c] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-cyan-400">
                    0{idx + 1}
                  </span>
                  <Droplets className="h-4 w-4 text-cyan-300/70" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {shape.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-cyan-300">
                  {shape.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {shape.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#06090d]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                Frequently Asked
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-white">
                Questions & Answers
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Have a question not covered here? Reach out directly through our
                studio contact page.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
              >
                <span>Ask Octopus Games</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-4 lg:col-span-8">
              {game.faqs.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-6"
                >
                  <h3 className="font-display text-base font-bold text-white">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
