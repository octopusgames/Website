import type { MetadataRoute } from "next";
import { GAMES_CATALOG } from "@/data/games";
import { STUDIO_INFO } from "@/data/studio";

const PAGES = [
  "/",
  "/games",
  ...GAMES_CATALOG.map((game) => `/games/${game.slug}`),
  "/updates",
  "/about",
  "/company",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/delete-data",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: new URL(path, STUDIO_INFO.siteUrl).href,
  }));
}
