import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Layers, ShieldCheck } from "lucide-react";
import { OctopusLogo } from "@/components/OctopusLogo";
import { STUDIO_INFO } from "@/data/studio";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${STUDIO_INFO.name}—our creative vision, multi-arm precision ethos, and focus on calm 16+ puzzle design.`,
};

export default function AboutPage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            About the Studio
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Eight arms, one clear focus: tactile puzzles without the noise.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Octopus Games is an independent mobile game studio built around
            creativity, multi-arm precision, and craft—starting with our flagship
            release, <strong className="text-white">Octa Color : Sort Puzzle</strong>.
          </p>
        </div>
      </section>

      <section className="border-b border-white/[0.08] bg-[#080d14]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#0e1722] to-[#060a0f] p-8 sm:p-10">
                <OctopusLogo size="lg" />
                <p className="mt-6 text-sm leading-relaxed text-slate-300">
                  The octopus is nature&apos;s master problem-solver—combining
                  curiosity, fluid adaptability, and eight-limbed precision.
                  That spirit guides how we tune every pour physics curve,
                  vessel silhouette, and interface detail.
                </p>
                <div className="mt-6 border-t border-white/[0.08] pt-5 font-mono text-xs text-cyan-300">
                  Flagship Release: Octa Color : Sort Puzzle · 100% Ad-Free · 16+
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <h2 className="font-display text-3xl font-bold text-white">
                Why start with one game?
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Many mobile studios chase volume—shipping dozens of hurried
                clones to see what sticks. We chose the harder, more rewarding
                path: build a single, deeply polished flagship puzzle title first.
              </p>
              <p className="text-base leading-relaxed text-slate-300">
                In <strong className="text-white">Octa Color : Sort Puzzle</strong>,
                that means obsessing over the details you actually feel during a
                quiet 15-minute session: responsive liquid pouring physics,
                multiple glass vessel shapes, crisp dark-mode legibility, and an
                unwavering 100% ad-free promise for players aged 16 and above.
              </p>

              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-4">
                  <Compass className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-3 font-display text-sm font-bold text-white">
                    Intentional Scope
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Depth over bloat, with room to grow cleanly.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-4">
                  <ShieldCheck className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-3 font-display text-sm font-bold text-white">
                    Zero Ad Clutter
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Respectful UX without forced interruptions.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-4">
                  <Layers className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-3 font-display text-sm font-bold text-white">
                    16+ Craftsmanship
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Designed for adult & late-teen concentration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap gap-4">
            <Link
              href="/games/octa-color-sort-puzzle"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3 text-sm font-bold text-[#051016]"
            >
              <span>See Octa Color : Sort Puzzle</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.07]"
            >
              <span>Contact the Studio</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
