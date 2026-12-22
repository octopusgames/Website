import type { Metadata } from "next";
import { Mail, MessageSquare, ShieldCheck, Smartphone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { STUDIO_INFO } from "@/data/studio";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${STUDIO_INFO.name} for Octa Color : Sort Puzzle feedback, press inquiries, or studio partnerships.`,
};

export default function ContactPage() {
  return (
    <div className="bg-[#06090d]">
      <section className="border-b border-white/[0.08] bg-octopus-glow">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Contact Octopus Games
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Talk directly with the studio.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Whether you have level feedback for Octa Color : Sort Puzzle, press
            questions, or a thoughtful partnership idea, we read every note.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-6">
              <Mail className="h-5 w-5 text-cyan-400" />
              <h2 className="mt-3 font-display text-base font-bold text-white">
                Studio & General
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Partnerships, business inquiries, and general studio contact.
              </p>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="mt-3 inline-block font-mono text-xs text-cyan-300 hover:underline"
              >
                {STUDIO_INFO.email}
              </a>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-6">
              <MessageSquare className="h-5 w-5 text-cyan-400" />
              <h2 className="mt-3 font-display text-base font-bold text-white">
                Player Support & Feedback
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Questions, bug reports, or vessel & physics suggestions for Octa Color : Sort Puzzle.
              </p>
              <a
                href={`mailto:${STUDIO_INFO.supportEmail}`}
                className="mt-3 inline-block font-mono text-xs text-cyan-300 hover:underline"
              >
                {STUDIO_INFO.supportEmail}
              </a>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0b1118] p-6">
              <div className="flex items-center gap-2 text-cyan-300">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-mono text-xs uppercase">16+ · Ad-Free</span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                Octopus Games builds focused titles for players aged 16 and
                above, primarily targeting Android / Google Play with zero
                in-game advertisements.
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
                <Smartphone className="h-4 w-4 text-cyan-400" />
                <span>{STUDIO_INFO.primaryPlatform}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
