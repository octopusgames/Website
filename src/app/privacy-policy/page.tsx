import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${STUDIO_INFO.name} and Octa Color : Sort Puzzle—reflecting our zero ad-network architecture and 16+ audience policy.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Zero Third-Party Ad Networks</span>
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
            {STUDIO_INFO.name} builds calm, focused mobile puzzle experiences—beginning
            with <strong>Octa Color : Sort Puzzle</strong>. Because our games are{" "}
            <strong>100% ad-free</strong>, we do not embed third-party ad
            networks, behavioral ad trackers, or cross-app advertising SDKs.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            2. Audience & Age Requirement (16+)
          </h2>
          <p className="mt-3">
            Our website and games, including Octa Color : Sort Puzzle, are designed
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
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
            <li>
              <strong>In-Game Data:</strong> Local puzzle progression, selected
              vessel shapes, and settings are stored locally on your device.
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
            4. No Sale of Personal Data
          </h2>
          <p className="mt-3">
            {STUDIO_INFO.name} does not sell, rent, or trade your personal
            information to data brokers or advertising exchanges.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-white">
            5. Contact Us
          </h2>
          <p className="mt-3">
            For any privacy questions or data deletion requests, contact us at{" "}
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
