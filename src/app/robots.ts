import type { MetadataRoute } from "next";
import { STUDIO_INFO } from "@/data/studio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", STUDIO_INFO.siteUrl).href,
  };
}
