import React from "react";
import Image from "next/image";

interface OctopusLogoProps {
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function OctopusMark({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/images/octopus-icon.png"
      alt="Octopus Games emblem"
      width={size}
      height={size}
      priority
      className={`object-contain ${className}`}
    />
  );
}

export function OctopusLogo({
  showWordmark = true,
  size = "md",
  className = "",
}: OctopusLogoProps) {
  const iconSize = size === "sm" ? 34 : size === "lg" ? 52 : 42;

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <OctopusMark
        size={iconSize}
        className="shrink-0 drop-shadow-[0_0_14px_rgba(0,229,255,0.22)]"
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-[0.06em] text-white uppercase ${
              size === "sm"
                ? "text-sm"
                : size === "lg"
                  ? "text-xl"
                  : "text-base"
            }`}
          >
            OCTOPUS
          </span>
          <span
            className={`font-display font-normal tracking-[0.22em] text-cyan-100/90 uppercase ${
              size === "sm"
                ? "text-[10px] mt-0.5"
                : size === "lg"
                  ? "text-xs mt-1"
                  : "text-[11px] mt-0.5"
            }`}
          >
            GAMES
          </span>
        </span>
      )}
    </span>
  );
}
