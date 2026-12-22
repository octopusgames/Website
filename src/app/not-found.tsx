import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OctopusMark } from "@/components/OctopusLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#06090d] px-4 py-20 text-center">
      <OctopusMark size={56} className="opacity-90" />
      <span className="mt-6 font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
        404 · Page Not Found
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
        That vessel appears to be empty.
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Head
        back to Octopus Games or jump straight into Octa Color : Sort Puzzle.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-[#051016]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back Home</span>
        </Link>
        <Link
          href="/games/octa-color-sort-puzzle"
          className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.07]"
        >
          Octa Color : Sort Puzzle
        </Link>
      </div>
    </div>
  );
}
