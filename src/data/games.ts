export type VesselShapeId = "tube" | "flask" | "decanter" | "vial";

export interface VesselShapeSpec {
  id: VesselShapeId;
  name: string;
  subtitle: string;
  description: string;
}

export interface GameFeature {
  title: string;
  description: string;
}

export interface GameFaq {
  question: string;
  answer: string;
}

export interface GameEntry {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  shortPitch: string;
  status: "Flagship Release" | "New Release" | "Coming Soon";
  featured: boolean;
  previewVariant: "liquid" | "arrow";
  genre: string;
  ageRating: string;
  monetization: string;
  platforms: string[];
  releaseWindow: string;
  videoUrl?: string;
  playStoreUrl?: string;
  accentColor: string;
  heroSummary: string;
  overview: string[];
  highlights: GameFeature[];
  vesselShapes: VesselShapeSpec[];
  technicalSpecs: { label: string; value: string }[];
  faqs: GameFaq[];
}

export const VESSEL_SHAPES: VesselShapeSpec[] = [
  {
    id: "tube",
    name: "Classic Test Tube",
    subtitle: "Clean cylindrical balance",
    description:
      "Precision-proportioned laboratory silhouette for crisp color reading and fast multi-pour scanning.",
  },
  {
    id: "flask",
    name: "Apothecary Flask",
    subtitle: "Tapered neck, weighted base",
    description:
      "Broad bottom chamber with a narrowed spout that emphasizes the visual satisfaction of every pouring arc.",
  },
  {
    id: "decanter",
    name: "Crystal Decanter",
    subtitle: "Faceted architectural geometry",
    description:
      "Angular shoulders and chamfered glass reflections tailored for players who enjoy tactile, high-contrast aesthetics.",
  },
  {
    id: "vial",
    name: "Bevelled Vial",
    subtitle: "Compact precision profile",
    description:
      "Sleek modern silhouette built for late-game boards with higher vessel counts and tighter spatial planning.",
  },
];

export const GAMES_CATALOG: GameEntry[] = [
  {
    slug: "octa-color-sort-puzzle",
    title: "Octa Color : Sort Puzzle",
    subtitle: "Tactile Liquid Logic",
    tagline:
      "A calm, ad-free color water sorting puzzle built for players aged 16 and above.",
    shortPitch:
      "The calm, oddly satisfying water sorting puzzle with smooth liquid physics, distinctive glass vessels, and 100% ad-free focus for 16+ players.",
    status: "Flagship Release",
    featured: true,
    previewVariant: "liquid",
    genre: "Spatial Logic & Sorting Puzzle",
    ageRating: "16+",
    monetization: "100% Ad-Free",
    platforms: ["Android (Google Play)"],
    releaseWindow: "Flagship Launch Title",
    // Drop an .mp4 recording in public/videos/octa-color-sort-puzzle.mp4 and set videoUrl: "/videos/octa-color-sort-puzzle.mp4" when ready
    videoUrl: undefined,
    playStoreUrl: undefined,
    accentColor: "#00e5ff",
    heroSummary:
      "Sort layered chromatic liquids across distinctive glass vessels with fluid pouring physics, zero ad interruptions, and deliberate difficulty curves designed for focused 16+ players.",
    overview: [
      "Octa Color : Sort Puzzle strips away the clutter of hyper-casual mobile apps—no flashing banners, no countdown pop-ups, and no forced video interruptions between levels.",
      "Each board challenges you to separate mixed chromatic layers until every vessel holds a single pure hue. Smooth pouring physics, subtle meniscus settling, and unlockable glass vessel silhouettes turn quiet spatial reasoning into a genuinely tactile ritual.",
      "Designed specifically for an audience aged 16 and above, the interface favors dark-glass clarity, restrained typography, and thoughtful late-stage puzzles over noisy cartoon gimmicks.",
    ],
    highlights: [
      {
        title: "Smooth Liquid Pouring Physics",
        description:
          "Fluid streams, natural tilt arcs, and gentle liquid level settling make every transfer feel responsive and unhurried.",
      },
      {
        title: "Multiple Vessel Shapes",
        description:
          "Play across varied glass silhouettes—including Classic Test Tubes, Apothecary Flasks, Crystal Decanters, and Bevelled Vials.",
      },
      {
        title: "100% Ad-Free Focus",
        description:
          "Never lose your train of thought to a surprise interstitial. Play one puzzle or twenty in complete, uninterrupted calm.",
      },
      {
        title: "16+ Mature Craft & Pacing",
        description:
          "Built for teens and adults seeking clean logic challenges, calm visual contrast, and respectful UX without childish noise.",
      },
      {
        title: "Tactical Undo & Extra Vessel Support",
        description:
          "Step back through moves cleanly or deploy an extra empty vessel when tackling dense multi-color boards.",
      },
      {
        title: "Offline-Ready Design",
        description:
          "Designed to run smoothly anywhere—commutes, flights, or quiet evening wind-down—without requiring constant connectivity.",
      },
    ],
    vesselShapes: VESSEL_SHAPES,
    technicalSpecs: [
      { label: "Genre", value: "Color Water Sorting Puzzle" },
      { label: "Audience Focus", value: "16+ (Teens & Adults)" },
      { label: "Advertisements", value: "None — 100% Ad-Free" },
      { label: "User Data", value: "No User Data Taken" },
      { label: "Primary Platform", value: "Android / Google Play" },
      { label: "Vessel Styles", value: "4+ Selectable Silhouettes" },
      { label: "Session Style", value: "Calm, Offline-Friendly" },
    ],
    faqs: [
      {
        question: "Is Octa Color : Sort Puzzle really 100% ad-free?",
        answer:
          "Yes. Octa Color : Sort Puzzle contains zero banner ads, zero interstitial pop-ups, and zero third-party ad networks. Our goal is uninterrupted puzzle focus.",
      },
      {
        question: "Why is Octa Color : Sort Puzzle positioned for players 16+?",
        answer:
          "Everything from our dark-glass visual language and restrained feedback to our analytical difficulty progression is tailored for older teens and adults rather than young children.",
      },
      {
        question: "What makes the vessel shapes different?",
        answer:
          "Players can switch between multiple glass vessel silhouettes—such as Test Tubes, Apothecary Flasks, Crystal Decanters, and Bevelled Vials—giving each session a distinct tactile feel while keeping color layers crystal clear.",
      },
      {
        question: "Which platforms is Octa Color : Sort Puzzle targeting?",
        answer:
          "Our primary launch focus is Android via Google Play, engineered for crisp performance across a wide range of phones and tablets.",
      },
    ],
  },
  {
    slug: "octa-arrow-sort-puzzle",
    title: "Octa Arrow : Sort Puzzle",
    subtitle: "Directional Flow Logic",
    tagline:
      "A calm, ad-free directional arrow sorting puzzle built for players aged 16 and above.",
    shortPitch:
      "The crisp, oddly satisfying directional arrow puzzle—clear tangled vector paths in the right order with zero ads for 16+ players.",
    status: "New Release",
    featured: false,
    previewVariant: "arrow",
    genre: "Directional Logic & Path Puzzle",
    ageRating: "16+",
    monetization: "100% Ad-Free",
    platforms: ["Android (Google Play)"],
    releaseWindow: "Second Studio Release",
    // Drop an .mp4 recording in public/videos/octa-arrow-sort-puzzle.mp4 and set videoUrl: "/videos/octa-arrow-sort-puzzle.mp4" when ready
    videoUrl: undefined,
    playStoreUrl: undefined,
    accentColor: "#8b5cf6",
    heroSummary:
      "Unravel interlocking directional arrow mazes in exact sequence with crisp tactile motion, zero ad interruptions, and calm cognitive pacing for focused 16+ players.",
    overview: [
      "Octa Arrow : Sort Puzzle brings the same calm, uninterrupted craft of Octopus Games to a clean spatial-sequencing challenge.",
      "Every board presents a tangled web of bent directional arrow paths—each path can only glide out of the maze when its forward exit lane is completely unobstructed. Finding the exact unlocking order turns dense geometric knots into smooth, rhythmic chain clears.",
      "Built exclusively for players aged 16 and above with zero ads and zero user data collection, every level stays sharp, legible, and deeply satisfying.",
    ],
    highlights: [
      {
        title: "Crisp Path-Gliding Physics",
        description:
          "Every unblocked arrow snakes smoothly around its bends and launches cleanly off the board with zero input lag.",
      },
      {
        title: "Interlocking Arrow Mazes",
        description:
          "Carefully tuned path layouts escalate from compact starter mazes to dense, multi-color directional knots.",
      },
      {
        title: "100% Ad-Free Focus",
        description:
          "Zero forced banners, zero video breaks, and zero timers—solve every board at your own calm pace.",
      },
      {
        title: "16+ Mature Visual Restraint",
        description:
          "High-contrast dark-glass geometry and refined jewel accents engineered for older teens and adults.",
      },
      {
        title: "No User Data Taken",
        description:
          "Plays cleanly offline with zero tracking SDKs, zero account walls, and zero personal data collection.",
      },
      {
        title: "Instant Undo & Clean Resets",
        description:
          "Test sequences freely, step back cleanly, and master multi-arrow clears without penalty screens.",
      },
    ],
    vesselShapes: [],
    technicalSpecs: [
      { label: "Genre", value: "Directional Arrow Puzzle" },
      { label: "Audience Focus", value: "16+ (Teens & Adults)" },
      { label: "Advertisements", value: "None — 100% Ad-Free" },
      { label: "User Data", value: "No User Data Taken" },
      { label: "Primary Platform", value: "Android / Google Play" },
      { label: "Session Style", value: "Calm, Offline-Friendly" },
    ],
    faqs: [
      {
        question: "How do you play Octa Arrow : Sort Puzzle?",
        answer:
          "Tap any arrow path whose forward exit lane to the edge of the maze is clear. Clearing one path opens lanes for others until the entire board is solved.",
      },
      {
        question: "Is Octa Arrow : Sort Puzzle 100% ad-free?",
        answer:
          "Yes. Just like Octa Color : Sort Puzzle, it contains zero banner ads, zero video interruptions, and zero third-party ad networks.",
      },
      {
        question: "Does Octa Arrow : Sort Puzzle collect user data?",
        answer:
          "No. No user data is taken, and puzzle progress stays locally on your device.",
      },
      {
        question: "Which platforms is it built for?",
        answer:
          "Primary launch focus is Android via Google Play, tuned for responsive touch control and 60fps animations.",
      },
    ],
  },
];

export const FUTURE_CATALOG_SLOT = {
  label: "Future Releases",
  title: "Thoughtful Expansion Ahead",
  description:
    "Octopus Games builds selectively. Alongside Octa Color : Sort Puzzle and Octa Arrow : Sort Puzzle, future original puzzle titles will join this slate as they reach studio polish.",
};

export function getFeaturedGame(): GameEntry {
  return GAMES_CATALOG.find((g) => g.featured) ?? GAMES_CATALOG[0];
}

export function getGameBySlug(slug: string): GameEntry | undefined {
  return GAMES_CATALOG.find((g) => g.slug === slug);
}
