import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Smartphone, UserCheck } from "lucide-react";
import { STUDIO_INFO, STUDIO_METRICS, STUDIO_PILLARS } from "@/data/studio";

export const metadata: Metadata = {
  title: "Company",
  description: `How ${STUDIO_INFO.name} operates—our ad-free studio charter, 16+ audience focus, and engineering discipline.`,
};

export default function CompanyPage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Company & Studio Charter
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Independent by design. Disciplined in craft.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Octopus Games was founded on a straightforward conviction: mobile
            puzzle players deserve quiet, responsive, high-craft software—free
            from ad clutter and built respectfully for an audience aged 16 and
            above.
          </p>
        </div>
      </section>

      {/* Studio Highlights */}
      <section className="border-b border-white/[0.08] bg-[#080d14]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-l border-cyan-400/35 pl-5"
              >
                <div className="font-display text-3xl font-bold text-white">
                  {metric.value}
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-cyan-300">
                  {metric.label}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad-Free Charter */}
      <section id="charter" className="border-b border-white/[0.08] bg-[#06090d]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                <ShieldCheck className="h-4 w-4" />
                The Ad-Free & 16+ Charter
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Why we refuse interruptive ad models.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Most mobile water-sorting apps treat player attention as ad
                inventory—interrupting every level with 30-second video walls,
                accidental tap banners, and aggressive countdown timers.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Octopus Games takes the opposite approach. We engineer calm,
                coherent puzzle spaces for players aged 16+ who want genuine
                mental decompression without surveillance SDKs or noise.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/10 bg-[#0b1118] p-7 sm:p-8">
                <h3 className="font-display text-lg font-bold text-white">
                  Studio Commitments
                </h3>
                <ul className="mt-5 space-y-4">
                  {[
                    "Zero banner ads, zero forced video interstitials, and zero third-party ad networks inside our games.",
                    "Designed specifically for players aged 16 and above—never marketed as a kids' app.",
                    "Primary engineering focus on Android (Google Play) performance, fluid frame pacing, and clean battery efficiency.",
                    "One flagship release perfected before expanding the catalog.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                    <UserCheck className="h-3.5 w-3.5 text-cyan-400" />
                    16+ Standard
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                    <Smartphone className="h-3.5 w-3.5 text-cyan-400" />
                    Android First
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Pillars */}
      <section className="bg-[#080d14]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <h2 className="font-display text-3xl font-bold text-white">
            Core Studio Principles
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-2xl border border-white/[0.08] bg-[#0c131c] p-6"
              >
                <span className="font-mono text-xs font-semibold text-cyan-400">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/games/octa-color-sort-puzzle"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-[#051016] transition-transform hover:scale-[1.02]"
            >
              <span>Explore Octa Color : Sort Puzzle</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.07]"
            >
              <span>Partner or Connect</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
