export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface StudioPillar {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface StudioUpdate {
  id: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  status: "Live" | "Milestone" | "In Progress";
}

export const STUDIO_INFO = {
  name: "Octopus Games",
  shortName: "Octopus",
  siteUrl: "https://octopusgames.vercel.app",
  tagline: "Play Without Limits — calm, ad-free mobile puzzle craft for 16+ players.",
  description:
    "Octopus Games is an independent mobile game studio crafting tactile, focused puzzle experiences for players aged 16 and above—starting with our flagship release, Octa Color : Sort Puzzle.",
  email: "octopusgames2026@gmail.com",
  pressEmail: "octopusgames2026@gmail.com",
  supportEmail: "octopusgames2026@gmail.com",
  location: "Independent Digital Studio",
  audienceFocus: "16+",
  monetizationStance: "100% Ad-Free",
  primaryPlatform: "Android (Google Play)",
  copyrightYear: "2026",
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "Company", href: "/company", description: "Studio standards, architecture & ad-free ethos" },
  { label: "Games", href: "/games", description: "Flagship release: Octa Color : Sort Puzzle" },
  { label: "About", href: "/about", description: "Our story, craft philosophy & 16+ focus" },
  { label: "Updates", href: "/updates", description: "Release notes & studio roadmap" },
  { label: "Contact", href: "/contact", description: "Feedback, press & partnerships" },
];

export interface SocialLink {
  id: "instagram" | "twitter" | "linkedin";
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/games.octopus" },
  { id: "twitter", label: "X (Twitter)", href: "https://x.com/OctopusGames26" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/octopusgames" },
];

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: "100%",
    label: "Ad-Free Gameplay",
    detail: "Zero forced video ads, banners, or mid-puzzle interruptions.",
  },
  {
    value: "16+",
    label: "Mature Audience Focus",
    detail: "Deliberate visual restraint and cognitive pacing—not built for kids.",
  },
  {
    value: "Android",
    label: "Google Play Launch",
    detail: "Engineered for smooth 60fps liquid rendering across modern Android devices.",
  },
  {
    value: "01",
    label: "Flagship Craft First",
    detail: "One polished title at a time rather than rushing disposable clones.",
  },
];

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    id: "precision",
    number: "01",
    title: "Multi-Arm Precision",
    description:
      "Every interaction—from touch hitboxes and liquid meniscus curves to subtle audio cues—is coordinated with studio-grade rigor.",
  },
  {
    id: "zero-ads",
    number: "02",
    title: "Uninterrupted Focus",
    description:
      "Great puzzles create flow state. We refuse to shatter concentration with pop-up timers, forced ad breaks, or manipulative dark patterns.",
  },
  {
    id: "mature-design",
    number: "03",
    title: "Designed for 16+ Minds",
    description:
      "Refined dark-glass aesthetics, balanced contrast, and escalating spatial logic crafted specifically for teens and adults.",
  },
  {
    id: "expandable-craft",
    number: "04",
    title: "Depth Over Volume",
    description:
      "Rather than flooding stores with dozens of prototypes, we pour all our craft into Octa Color : Sort Puzzle before greenlighting what comes next.",
  },
];

export const STUDIO_UPDATES: StudioUpdate[] = [
  {
    id: "csp-launch-prep",
    date: "December 2026",
    tag: "Flagship Title",
    title: "Octa Color : Sort Puzzle — Vessel Silhouette & Liquid Physics Polish",
    summary:
      "Finalized four distinct vessel silhouettes—Classic Tubes, Apothecary Flasks, Crystal Decanters, and Bevelled Vials—paired with smooth tilt-and-pour fluid transitions.",
    status: "Live",
  },
  {
    id: "ad-free-charter",
    date: "November 2026",
    tag: "Studio Charter",
    title: "Publishing Our 100% Ad-Free & 16+ Design Commitment",
    summary:
      "Formalized Octopus Games' player-first charter: zero third-party ad SDKs, zero tracking-driven monetization, and clear 16+ audience positioning.",
    status: "Milestone",
  },
  {
    id: "next-horizon",
    date: "Q1 2027",
    tag: "Roadmap",
    title: "Post-Launch Level Packs & Next Tactile Puzzle R&D",
    summary:
      "Expanding Octa Color : Sort Puzzle with curated challenge tiers while beginning early prototyping on our second standalone logic title.",
    status: "In Progress",
  },
];
