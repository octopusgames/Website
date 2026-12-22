import React from "react";
import Link from "next/link";

interface GooglePlayBadgeProps {
  href?: string;
  external?: boolean;
  className?: string;
}

export function GooglePlayBadge({
  href = "/games/octa-color-sort-puzzle",
  external = false,
  className = "",
}: GooglePlayBadgeProps) {
  const content = (
    <span
      className={`group inline-flex items-center gap-3 rounded-xl border border-white/25 bg-black/85 px-4 py-2.5 text-left shadow-lg shadow-black/50 backdrop-blur-md transition-all duration-200 hover:border-cyan-300/70 hover:bg-black hover:shadow-cyan-500/20 ${className}`}
    >
      {/* Authentic 4-color Google Play triangle */}
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 shrink-0"
        aria-hidden="true"
      >
        <path
          fill="#00D2FF"
          d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.61-1.34z"
        />
        <path
          fill="#00F076"
          d="M17.207 8.586L13.793 12l-10.183-10.186c.38-.344.91-.46 1.448-.165l12.149 6.937z"
        />
        <path
          fill="#FF3A44"
          d="M17.207 15.414L5.058 22.351c-.538.295-1.068.179-1.448-.165L13.793 12l3.414 3.414z"
        />
        <path
          fill="#FFD400"
          d="M20.69 10.578c1.08.617 1.08 2.227 0 2.844l-3.483 1.992L13.793 12l3.414-3.414 3.483 1.992z"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="text-[10px] font-medium tracking-[0.08em] text-slate-300 uppercase">
          Get it on
        </span>
        <span className="mt-1 font-display text-base font-semibold tracking-tight text-white">
          Google Play
        </span>
      </span>
    </span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        className="inline-block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label="Get it on Google Play — Explore Octa Color : Sort Puzzle"
      className="inline-block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      {content}
    </Link>
  );
}
