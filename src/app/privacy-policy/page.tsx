import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${STUDIO_INFO.name} mobile games and website—detailing Google Play Games login, saved games, the online player ranking, data deletion, and our 16+ audience policy.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Play Games Login · No Ads · No Data Sales</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 font-mono text-xs text-slate-400">
            Last Updated: December 2026 · {STUDIO_INFO.name}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-10 px-4 py-14 text-sm leading-relaxed text-slate-300 sm:px-6 sm:text-base lg:px-8 lg:py-20">
        <section>
          <h2 className="font-display text-xl font-bold text-white">
            1. Our Privacy Philosophy
          </h2>
          <p className="mt-3">
            {STUDIO_INFO.name} builds calm, focused mobile puzzle and strategy
            experiences. This Privacy Policy applies equally to all{" "}
            {STUDIO_INFO.name} mobile titles and our website. Because our games
            are <strong>100% ad-free</strong>, we do not embed third-party ad
            networks, behavioral ad trackers, or cross-app advertising SDKs.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            2. Audience & Age Requirement (16+)
          </h2>
          <p className="mt-3">
            Our website and all {STUDIO_INFO.name} games are designed
            specifically for individuals aged <strong>16 and above</strong>. We
            do not knowingly market to or collect personal data from children
            under 16. If you believe someone under 16 has submitted personal
            information to us, please email{" "}
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="text-cyan-300 underline underline-offset-2"
            >
              {STUDIO_INFO.email}
            </a>{" "}
            so we can remove it promptly.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            3. Information We Collect
          </h2>
          <p className="mt-3">
            Across all {STUDIO_INFO.name} titles, we follow strict data
            minimization and{" "}
            <strong>
              only collect what is needed to sign in, to save your game, to show
              the player ranking and to answer you
            </strong>
            :
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
            <li>
              <strong>Google Play Games Login Data:</strong> When you sign in
              using Google Play Games Services, we receive only the basic
              authentication identifiers provided by Play Games (such as your
              Play Games player ID, gamer tag/display profile, and game
              progression/achievements synced to your account).
            </li>
            <li>
              <strong>Saved Game:</strong> When you sign in, your game progress
              (levels, hearts, coins, purchases made with game coins, game name,
              country flag and player icon) is saved in your own Google account,
              so you can get it back on a new phone.
            </li>
            <li>
              <strong>Online Player Ranking (Octa Arrow):</strong> When you sign
              in with Google Play Games, your game name, country flag, player
              icon, number of finished levels and number of hearts are shown to
              all other signed-in players of the game in the ranking. We store
              them together with an ID that is made for your Play Games account.
              The country is the flag you pick yourself; we do not use your
              location. You can turn the ranking off at any time in your profile
              in the game. Guests are not in the ranking and nothing about them
              is sent to us. If you report another player&apos;s name, we store
              the reported name, that player&apos;s ID and your ID until we have
              checked the report.
            </li>
            <li>
              <strong>Local Device Settings:</strong> Preferences such as sound,
              visual styles, and offline progress are stored locally on your
              device.
            </li>
            <li>
              <strong>Website Preferences:</strong> Our website stores a minimal
              local preference flag in your browser solely to remember that you
              dismissed our zero-ad-tracking notice.
            </li>
            <li>
              <strong>Direct Contact & Support:</strong> When you email us or
              submit a contact message, we use your name, email address, and
              message only to respond to your inquiry.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            4. No Sale of Personal Data & Third-Party Services
          </h2>
          <p className="mt-3">
            {STUDIO_INFO.name} does not sell, rent, or trade your personal
            information to data brokers or advertising exchanges. Authentication
            and player sign-in through Google Play Games Services are governed
            by Google&apos;s Privacy Policy solely to support login and game
            services.
          </p>
          <p className="mt-3">
            The player ranking is stored with Google Firebase (Google Cloud),
            which works for us as a service provider. The data is sent over an
            encrypted connection. We do not use Firebase to show ads or to
            follow you across other apps.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            5. Keeping and Deleting Your Data
          </h2>
          <p className="mt-3">
            Your line in the ranking is kept until you delete it. You can delete
            it yourself at any time: open your profile in the game and turn off{" "}
            <strong>&quot;Show me in the ranking&quot;</strong>. Your line and
            your ranking ID are then deleted from our database.
          </p>
          <p className="mt-3">
            You can also ask us by email. How to do this, and how to delete your
            saved game, is explained on our page{" "}
            <Link
              href="/delete-data"
              className="text-cyan-300 underline underline-offset-2"
            >
              Delete Your Data
            </Link>
            .
          </p>
          <p className="mt-3">
            You may disconnect Google Play Games access at any time from your
            Google Account or Play Games app settings. For any privacy question,
            contact us at{" "}
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="text-cyan-300 underline underline-offset-2"
            >
              {STUDIO_INFO.email}
            </a>{" "}
            or visit our{" "}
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
