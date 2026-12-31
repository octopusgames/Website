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
  status: "Out Now" | "Coming Soon";
  featured: boolean;
  previewVariant: "liquid" | "arrow" | "block" | "snake";
  genre: string;
  ageRating: string;
  monetization: string;
  /** Sign-in chip in the games catalog; "Play Games Login" when not set */
  signInLabel?: string;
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
    status: "Out Now",
    featured: true,
    previewVariant: "liquid",
    genre: "Spatial Logic & Sorting Puzzle",
    ageRating: "16+",
    monetization: "100% Ad-Free",
    platforms: ["Android (Google Play)"],
    releaseWindow: "Out Now",
    // Drop an .mp4 recording in public/videos/octa-color-sort-puzzle.mp4 and set videoUrl: "/videos/octa-color-sort-puzzle.mp4" when ready
    videoUrl: undefined,
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.octopusgames.octacolorsortpuzzle&pcampaignid=web_share",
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
      { label: "Data Collection", value: "Play Games Login Only" },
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
        question: "Where can I download Octa Color : Sort Puzzle?",
        answer:
          "Octa Color : Sort Puzzle is available now on Android via Google Play, engineered for crisp performance across a wide range of phones and tablets.",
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
    status: "Out Now",
    featured: false,
    previewVariant: "arrow",
    genre: "Directional Logic & Path Puzzle",
    ageRating: "16+",
    monetization: "100% Ad-Free",
    platforms: ["Android (Google Play)"],
    releaseWindow: "Out Now",
    // Drop an .mp4 recording in public/videos/octa-arrow-sort-puzzle.mp4 and set videoUrl: "/videos/octa-arrow-sort-puzzle.mp4" when ready
    videoUrl: undefined,
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.octopusgames.octaarrowsortpuzzle",
    accentColor: "#8b5cf6",
    heroSummary:
      "Octa Arrow is a free arrow puzzle game for Android. Tap the arrows in the right order, clear 100 picture levels, and take all the time you need: no ads and no timer.",
    overview: [
      "Octa Arrow : Sort Puzzle brings the same calm, uninterrupted craft of Octopus Games to a clean spatial-sequencing challenge.",
      "Every board presents a tangled web of bent directional arrow paths—each path can only glide out of the maze when its forward exit lane is completely unobstructed. Finding the exact unlocking order turns dense geometric knots into smooth, rhythmic chain clears.",
      "Built exclusively for players aged 16 and above with zero ads—we only collect what is needed to sign in with Google Play Games, save your game and show the player ranking.",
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
        title: "Online Player Ranking",
        description:
          "Sign in with Google Play Games and compare your levels and hearts with players from the whole world and your country—zero ad SDKs or data selling.",
      },
      {
        title: "3 Hints & 3 Hearts per Level",
        description:
          "A blocked arrow costs a heart, so look before you tap. Stuck? Use one of three hints, or start the level again.",
      },
    ],
    vesselShapes: [],
    technicalSpecs: [
      { label: "Genre", value: "Directional Arrow Puzzle" },
      { label: "Audience Focus", value: "16+ (Teens & Adults)" },
      { label: "Advertisements", value: "None — 100% Ad-Free" },
      { label: "Data Collection", value: "Play Games Login & Ranking" },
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
        question: "What data does Octa Arrow : Sort Puzzle collect?",
        answer:
          "If you sign in with Google Play Games, we save your game progress and show your game name, flag, icon, levels and hearts to other players in the ranking. You can turn the ranking off in your profile. Guests are not in the ranking. No ad tracking or data selling.",
      },
      {
        question: "Where can I download Octa Arrow : Sort Puzzle?",
        answer:
          "Octa Arrow : Sort Puzzle is available now on Android via Google Play, tuned for responsive touch control and 60fps animations.",
      },
    ],
  },
  {
    slug: "octa-block-board-game",
    title: "Octa Block : Board Game",
    subtitle: "Tactical Wall Strategy",
    tagline:
      "A calm, ad-free tactical grid and wall-blocking board game built for players aged 16 and above.",
    shortPitch:
      "Outsmart your rival across a 9x9 tactical board—race your orb to the opposite edge while placing strategic blocking walls, 100% ad-free for 16+ players.",
    status: "Coming Soon",
    featured: false,
    previewVariant: "block",
    genre: "Turn-Based Tactical Board Game",
    ageRating: "16+",
    monetization: "100% Ad-Free",
    platforms: ["Android (Google Play)"],
    releaseWindow: "Coming Soon",
    // Drop an .mp4 recording in public/videos/octa-block-board-game.mp4 and set videoUrl: "/videos/octa-block-board-game.mp4" when ready
    videoUrl: undefined,
    playStoreUrl: undefined,
    accentColor: "#10b981",
    heroSummary:
      "Navigate a minimalist 9x9 strategy board where every turn balances forward movement with placing limited horizontal or vertical walls to reroute your opponent—completely ad-free for 16+ thinkers.",
    overview: [
      "Octa Block : Board Game distills classic corridor-blocking strategy into a sleek, dark-mode mobile duel.",
      "Starting from opposite goal rows, each player commands a glowing orb and ten tactical walls. On every turn, advance one space toward the opponent's home row or drop a two-tile wall to force a detour—always leaving at least one open path.",
      "Engineered for players aged 16 and above with zero ads, zero tracking, and crisp real-time or solo tactical pacing.",
    ],
    highlights: [
      {
        title: "Pure 9x9 Corridor Strategy",
        description:
          "Simple rules with deep emergent tactics: every wall you spend reshapes the shortest path for both players.",
      },
      {
        title: "10 Tactical Walls Per Match",
        description:
          "Switch seamlessly between horizontal and vertical walls with clear placement previews and path-validity checks.",
      },
      {
        title: "100% Ad-Free Focus",
        description:
          "Zero banners, zero mid-match video breaks, and zero distractions when planning critical late-game moves.",
      },
      {
        title: "16+ Minimalist Dark UI",
        description:
          "High-contrast obsidian board, subtle goal-row tints, and luminous green and coral pieces tailored for adult focus.",
      },
      {
        title: "Play Games Login Data Only",
        description:
          "We only collect the minimal sign-in data needed for Google Play Games login—zero ad SDKs or data selling.",
      },
      {
        title: "Crisp Match Clock & Controls",
        description:
          "Clean move timers, intuitive tap-to-step movement, and instant wall orientation toggles built for one-handed mobile play.",
      },
    ],
    vesselShapes: [],
    technicalSpecs: [
      { label: "Genre", value: "Tactical Wall Board Game" },
      { label: "Audience Focus", value: "16+ (Teens & Adults)" },
      { label: "Advertisements", value: "None — 100% Ad-Free" },
      { label: "Data Collection", value: "Play Games Login Only" },
      { label: "Primary Platform", value: "Android / Google Play" },
      { label: "Release Status", value: "Coming Soon" },
    ],
    faqs: [
      {
        question: "How do you win in Octa Block : Board Game?",
        answer:
          "Be the first player to reach any tile on the opposite home row—the green orb aims for the top green row while the red orb aims for the bottom coral row.",
      },
      {
        question: "Can a wall completely trap a player?",
        answer:
          "No. Following classic corridor strategy rules, walls can reroute and delay an opponent, but every placement must leave at least one valid path to each player's goal row.",
      },
      {
        question: "Is Octa Block : Board Game ad-free and private?",
        answer:
          "Yes. Like all Octopus Games titles, it is 100% ad-free, designed for 16+ players, and collects data only for Google Play Games login.",
      },
      {
        question: "When will it release on Google Play?",
        answer:
          "Octa Block : Board Game is currently marked Coming Soon alongside our upcoming launch lineup for Android / Google Play.",
      },
    ],
  },
  {
    slug: "snake-hunter-hunting-game",
    title: "Snake Hunter: Hunting Game",
    subtitle: "Arena Survival Hunt",
    tagline:
      "An ad-free snake arena game—outsmart up to 50 AI snakes offline or play with real people online, built for players aged 16 and above.",
    shortPitch:
      "Start small, eat everything, and trap your rivals—hunt AI snakes offline or real people online, 100% ad-free for 16+ players.",
    status: "Coming Soon",
    featured: false,
    previewVariant: "snake",
    genre: "Snake Arena Action Game",
    ageRating: "16+",
    monetization: "100% Ad-Free",
    signInLabel: "Sign-In Optional",
    platforms: ["Android (Google Play)"],
    releaseWindow: "Coming Soon",
    // Drop an .mp4 recording in public/videos/snake-hunter-hunting-game.mp4 and set videoUrl: "/videos/snake-hunter-hunting-game.mp4" when ready
    videoUrl: undefined,
    playStoreUrl: undefined,
    accentColor: "#ff9f1c",
    heroSummary:
      "Glide through bright arenas, gather food, and grow into the biggest snake while you trap your rivals. Play offline against AI snakes or online with real people—no ads and no purchases.",
    overview: [
      "Snake Hunter: Hunting Game starts you small. Eat everything you find, grow longer, and cut off the snakes around you.",
      "One wrong turn and you burst into a trail of snacks for everyone else—so every boost, every gap, and every circle around a rival is a risk worth thinking about.",
      "Play offline against 15, 30, or 50 computer-controlled snakes, or go online with a quick match or a private room for your friends. AI snakes always carry a BOT label, so you know who is real.",
    ],
    highlights: [
      {
        title: "Offline Against AI Snakes",
        description:
          "Face 15, 30, or 50 computer-controlled snakes. Some are greedy, some are careful, and some hunt you. Choose Relaxed, Normal, or Fierce.",
      },
      {
        title: "Online With Real People",
        description:
          "Jump straight into an arena with a quick match, or open a room and send your friends the code. There is no chat.",
      },
      {
        title: "100% Ad-Free, No Purchases",
        description:
          "Zero banners, zero video breaks, and nothing to buy. Open the game and play—no sign-up needed.",
      },
      {
        title: "Make the Snake Yours",
        description:
          "Collect 30 snake skins and 30 avatars, then mix colours, patterns, heads, eyes, tails, and boost trails.",
      },
      {
        title: "6 Arenas, Always a New Goal",
        description:
          "Hunt from Tropical Jungle to Neon Galaxy with 3 daily challenges, 40 achievements, levels, records, and match history.",
      },
      {
        title: "Easy to Pick Up",
        description:
          "A short practice arena teaches you to steer, boost, and trap. The joystick can be resized and has a left-handed mode.",
      },
    ],
    vesselShapes: [],
    technicalSpecs: [
      { label: "Genre", value: "Snake Arena Action" },
      { label: "Audience Focus", value: "16+ (Teens & Adults)" },
      { label: "Advertisements", value: "None — 100% Ad-Free" },
      { label: "Play Modes", value: "Offline vs AI & Online" },
      { label: "Sign-In", value: "Optional (Play Games)" },
      { label: "Languages", value: "English, Hindi, Gujarati" },
      { label: "Primary Platform", value: "Android / Google Play" },
      { label: "Release Status", value: "Coming Soon" },
    ],
    faqs: [
      {
        question: "How do you play Snake Hunter: Hunting Game?",
        answer:
          "Steer your snake, eat food to grow, and make other snakes run into your body. If your head touches another snake, you burst into food and the hunt starts again.",
      },
      {
        question: "Can I play without the internet?",
        answer:
          "Yes. Everything except online play works offline, including matches against up to 50 AI snakes.",
      },
      {
        question: "Are there ads or purchases, and do I need an account?",
        answer:
          "There are no ads and no purchases. You do not need an account: signing in with Google Play Games is optional and the whole game works without it.",
      },
      {
        question: "When will it release on Google Play?",
        answer:
          "Snake Hunter: Hunting Game is currently marked Coming Soon for Android / Google Play.",
      },
    ],
  },
];

export const FUTURE_CATALOG_SLOT = {
  label: "Future Releases",
  title: "Thoughtful Expansion Ahead",
  description:
    "Octopus Games builds selectively. Across all our titles, every game is crafted cleanly without ads, with minimal data collection and no data selling.",
};

export function getFeaturedGame(): GameEntry {
  return GAMES_CATALOG.find((g) => g.featured) ?? GAMES_CATALOG[0];
}

export function getGameBySlug(slug: string): GameEntry | undefined {
  return GAMES_CATALOG.find((g) => g.slug === slug);
}
