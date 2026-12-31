import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { OctaArrowInteractiveDemo } from "@/components/OctaArrowInteractiveDemo";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import { getGameBySlug } from "@/data/games";
import { STUDIO_INFO } from "@/data/studio";

const game = getGameBySlug("octa-arrow-sort-puzzle")!;

const pageUrl = `${STUDIO_INFO.siteUrl}/games/${game.slug}`;
const iconUrl = `${STUDIO_INFO.siteUrl}/images/octa-arrow-icon.png`;
const searchTitle = `${game.title} – Android Game`;
const searchDescription =
  "Octa Arrow : Sort Puzzle is a free Android arrow puzzle game by Octopus Games. Tap the arrows in the right order and clear 100 levels. No ads.";

export const metadata: Metadata = {
  title: searchTitle,
  description: searchDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: searchTitle,
    description: searchDescription,
    url: pageUrl,
    type: "website",
    siteName: STUDIO_INFO.name,
    images: [{ url: iconUrl, width: 512, height: 512, alt: `${game.title} icon` }],
  },
};

// Game details for search engines (schema.org). Google wants VideoGame paired with an app type.
const structuredData = {
  "@context": "https://schema.org",
  "@type": ["MobileApplication", "VideoGame"],
  name: game.title,
  alternateName: "Octa Arrow",
  description: searchDescription,
  url: pageUrl,
  image: iconUrl,
  operatingSystem: "ANDROID",
  gamePlatform: "Android",
  applicationCategory: "GameApplication",
  genre: "Puzzle",
  installUrl: game.playStoreUrl,
  sameAs: game.playStoreUrl,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  publisher: {
    "@type": "Organization",
    name: STUDIO_INFO.name,
    url: STUDIO_INFO.siteUrl,
  },
};

export default function OctaArrowSortPuzzlePage() {
  return (
    <div className="bg-[#06090d]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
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
                  Play Games Login
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {game.title}
              </h1>
              <p className="mt-2 font-display text-lg text-violet-300">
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
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.09]"
                >
                  <span>Send Player Feedback</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <OctaArrowInteractiveDemo />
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
                Directional vector logic built for calm focus.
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
                <div className="mt-6 rounded-2xl border border-violet-400/25 bg-violet-400/10 p-4 text-xs leading-relaxed text-violet-100">
                  <div className="flex items-center gap-2 font-semibold text-violet-300">
                    <Smartphone className="h-4 w-4" />
                    <span>Android / Google Play Focus</span>
                  </div>
                  <p className="mt-1.5 text-slate-300">
                    Engineered for crisp tap precision, smooth directional
                    motion, and effortless offline sessions across Android
                    phones and tablets.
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
                className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-6 transition-colors hover:border-violet-400/35"
              >
                <CheckCircle2 className="h-5 w-5 text-violet-400" />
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

      {/* FAQ */}
      <section className="bg-[#080d14]">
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
