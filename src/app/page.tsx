import React from "react";
import { PlayWithoutLimitsHero } from "@/components/PlayWithoutLimitsHero";
import { GameVideoShowcase } from "@/components/GameVideoShowcase";
import { HomeSnapContainer } from "@/components/HomeSnapContainer";
import { GAMES_CATALOG } from "@/data/games";

export default function HomePage() {
  return (
    <HomeSnapContainer>
      {/* 1. OPENING 3D HERO: "PLAY WITHOUT LIMITS" */}
      <PlayWithoutLimitsHero />

      {/* 2. SCROLL-TRIGGERED FULL-BLEED GAME VIDEO SHOWCASE(S) — SCALES AS GAMES INCREASE */}
      {GAMES_CATALOG.map((game, index) => (
        <GameVideoShowcase key={game.slug} game={game} index={index} />
      ))}
    </HomeSnapContainer>
  );
}
