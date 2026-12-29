import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_INFO } from "@/data/studio";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing the ${STUDIO_INFO.name} website and all ${STUDIO_INFO.name} mobile games.`,
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Legal
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-3 font-mono text-xs text-slate-400">
            Last Updated: December 2026 · {STUDIO_INFO.name}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-10 px-4 py-14 text-sm leading-relaxed text-slate-300 sm:px-6 sm:text-base lg:px-8 lg:py-20">
        <section>
          <h2 className="font-display text-xl font-bold text-white">
            1. Acceptance of Terms
          </h2>
          <p className="mt-3">
            By accessing the {STUDIO_INFO.name} website or playing any mobile
            game published by {STUDIO_INFO.name}, you agree to be bound by these
            Terms of Service. These Terms apply uniformly across all{" "}
            {STUDIO_INFO.name} titles.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            2. Eligibility (16+ Audience)
          </h2>
          <p className="mt-3">
            All {STUDIO_INFO.name} games and services are intended for users aged{" "}
            <strong>16 years and older</strong>. By using our software, you
            confirm that you meet this minimum age requirement.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            3. License, Ad-Free Play & Google Play Games Sign-In
          </h2>
          <p className="mt-3">
            {STUDIO_INFO.name} grants you a personal, non-exclusive,
            non-transferable license to play our mobile games for personal
            entertainment. Consistent with our studio charter, all titles are
            provided without third-party in-game advertising interruptions, and
            account sign-in is handled solely through Google Play Games using
            only the minimal data required for authentication and game saves.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            4. Intellectual Property
          </h2>
          <p className="mt-3">
            All artwork, the {STUDIO_INFO.name} brand mark, game designs, visual
            effects, audio, copy, and software code across all our titles are
            the intellectual property of {STUDIO_INFO.name}. You may not copy,
            redistribute, reverse engineer, or create unauthorized commercial
            derivatives of our games or site assets.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            5. Updates & Availability
          </h2>
          <p className="mt-3">
            We may update our games, Google Play Games integration, platform
            support, or these Terms over time as we refine our titles and expand
            our studio catalog.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            6. Player Names and Ranking
          </h2>
          <p className="mt-3">
            In some games your game name, flag, icon and results are shown to
            other players. Do not use a name that is insulting, hateful, sexual,
            threatening, misleading or that contains private information about
            anybody. Players can report a name in the game. We may change or
            remove a name or a ranking entry that breaks these rules or that was
            reached by cheating.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            7. Contact
          </h2>
          <p className="mt-3">
            Questions regarding these Terms can be sent to{" "}
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="text-cyan-300 underline underline-offset-2"
            >
              {STUDIO_INFO.email}
            </a>{" "}
            or via our{" "}
            <Link
              href="/contact"
              className="text-cyan-300 underline underline-offset-2"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
