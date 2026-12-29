import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_INFO } from "@/data/studio";

export const metadata: Metadata = {
  title: "Delete Your Data",
  description: `How to delete your ranking account and data in Octa Arrow : Sort Puzzle by ${STUDIO_INFO.name}.`,
};

export default function DeleteDataPage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Legal
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Delete Your Data
          </h1>
          <p className="mt-3 font-mono text-xs text-slate-400">
            Octa Arrow : Sort Puzzle · {STUDIO_INFO.name}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-10 px-4 py-14 text-sm leading-relaxed text-slate-300 sm:px-6 sm:text-base lg:px-8 lg:py-20">
        <p>
          This page explains how to delete your ranking account and data in the
          game <strong>Octa Arrow : Sort Puzzle</strong> by {STUDIO_INFO.name}.
        </p>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            In the game (fastest)
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-300">
            <li>
              Open Octa Arrow and tap your round profile picture at the top
              left.
            </li>
            <li>
              Turn off <strong>&quot;Show me in the ranking&quot;</strong>.
            </li>
          </ol>
          <p className="mt-3">
            Your game name, flag, icon, levels, hearts and your ranking ID are
            deleted from our database as soon as your phone is online.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            By email, also without the game
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-300">
            <li>
              Write to{" "}
              <a
                href={`mailto:${STUDIO_INFO.email}?subject=Delete%20my%20Octa%20Arrow%20data`}
                className="text-cyan-300 underline underline-offset-2"
              >
                {STUDIO_INFO.email}
              </a>{" "}
              with the subject{" "}
              <strong>&quot;Delete my Octa Arrow data&quot;</strong>.
            </li>
            <li>
              Tell us your game name, your country flag and your number of
              finished levels, so we can find you.
            </li>
          </ol>
          <p className="mt-3">
            We delete your data within 30 days and answer you when it is done.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            Your saved game
          </h2>
          <p className="mt-3">
            Your levels, coins and purchases are saved in your own Google
            account, not with us. To delete them, open the Google Play Games
            app, go to Settings and delete your Play Games data for Octa Arrow.
            A guest&apos;s progress is only on the phone and is deleted when the
            game is uninstalled.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            What is deleted and what is kept
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
            <li>
              <strong>Deleted:</strong> game name, flag, icon, levels, hearts,
              ranking ID.
            </li>
            <li>
              <strong>Kept:</strong> emails you sent us, as long as we need them
              to answer you, and reports about a player&apos;s name, until we
              have checked them. Nothing else.
            </li>
          </ul>
          <p className="mt-3">
            More about your data is in our{" "}
            <Link
              href="/privacy-policy"
              className="text-cyan-300 underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
