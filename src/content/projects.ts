import type { ServiceId } from "./services";

/**
 * These are STUDIO CONCEPTS (demo visuals), not client work.
 * Replace with real projects + screenshots when available, and set `concept: false`.
 */
export type Project = {
  slug: string;
  title: string;
  accentWord: string;
  category: ServiceId;
  label: string;
  concept: boolean;
  summary: string;
  brief: string;
  challenge: string;
  approach: [string, string][];
  palette: string[];
  type: string;
  motion: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "ceramics-storefront",
    title: "Slow Objects",
    accentWord: "storefront",
    category: "shopify",
    label: "Shopify",
    concept: true,
    summary: "A gallery-like store for small-batch ceramics where each piece gets room to breathe.",
    brief: "Self-initiated study: how could a small ceramics shop sell like a gallery without slowing down the purchase?",
    challenge: "Hand-made pieces vary. The page has to communicate scale, glaze and uniqueness while keeping 'add to bag' always close.",
    approach: [
      ["One object per view", "Large stills with a persistent, quiet purchase bar."],
      ["Scale cues", "Dimension overlays replace long spec tables."],
      ["Drop rhythm", "Collections presented as numbered firings with availability states."],
    ],
    palette: ["#e7d9c3", "#b4532e", "#3b2a22", "#8fa08a"],
    type: "High-contrast serif display with a compact grotesque for commerce details.",
    motion: "Objects rotate a few degrees with scroll; the bag slides in as a tray, never a full-page interrupt.",
  },
  {
    slug: "architecture-journal",
    title: "Section & Plan",
    accentWord: "journal",
    category: "wordpress",
    label: "WordPress",
    concept: true,
    summary: "An editorial architecture journal built around flexible, art-directable blocks.",
    brief: "Self-initiated study: a publishing system where every long-read can feel designed, without custom code per article.",
    challenge: "Editors need freedom over layout while the grid, type and image ratios remain consistent.",
    approach: [
      ["Drawing-grid system", "A 12-column grid borrowed from technical drawings."],
      ["Six story blocks", "Plate, pair, quote, plan, index and marginalia."],
      ["Reading mode", "A calm, high-legibility view with a progress rule."],
    ],
    palette: ["#ece8df", "#1f2a2c", "#c7542f", "#9aa7a4"],
    type: "Wide grotesque headlines, serif body for long reading.",
    motion: "Images open along a section line, like a drawing being cut.",
  },
  {
    slug: "observatory-experience",
    title: "Night Orbit",
    accentWord: "experience",
    category: "code",
    label: "Custom Code",
    concept: true,
    summary: "A scroll-driven web story about the night sky, drawn entirely in the browser.",
    brief: "Self-initiated study: teach celestial motion through interaction, without a single video file.",
    challenge: "Rich visuals must run smoothly on a mid-range phone and remain understandable with motion reduced.",
    approach: [
      ["Canvas first", "Procedural drawing keeps the payload tiny."],
      ["Scroll as time", "The visitor's scroll position advances the night."],
      ["Static storyboard", "A reduced-motion path presents the same story as plates."],
    ],
    palette: ["#0d0f1f", "#e9c58a", "#ff6a3d", "#5d6aa8"],
    type: "Geometric display paired with monospaced coordinates.",
    motion: "Orbits are scrubbed by scroll; labels attach and detach as bodies align.",
  },
  {
    slug: "documentary-cut",
    title: "Salt Roads",
    accentWord: "film cut",
    category: "editing",
    label: "Video Editing",
    concept: true,
    summary: "An editorial treatment for a short documentary: structure, grade and title design.",
    brief: "Self-initiated study: a treatment for a six-minute documentary about coastal trade routes.",
    challenge: "Hold attention with slow subject matter while keeping the pace honest to the people in it.",
    approach: [
      ["Three-act paper edit", "Arrival, labour, departure."],
      ["Warm-cool grade", "Human moments warm; landscapes held cool."],
      ["Sound bridges", "Ambient audio leads each cut by a few frames."],
    ],
    palette: ["#d9b38c", "#284b55", "#14100f", "#c65d3b"],
    type: "Condensed titles with generous subtitles.",
    motion: "Titles track slowly against the horizon line; cuts follow breath, not beat.",
  },
  {
    slug: "identity-in-motion",
    title: "Kinetic Mark",
    accentWord: "system",
    category: "animation",
    label: "Video Animation",
    concept: true,
    summary: "A motion identity where one mark unfolds into every format a brand needs.",
    brief: "Self-initiated study: design a logo that is defined by how it moves, not just how it looks.",
    challenge: "The mark must read as static in print and still feel alive on screen.",
    approach: [
      ["One primitive", "All shapes derive from a folded quarter-circle."],
      ["Easing as brand", "Two signature curves used everywhere."],
      ["Toolkit", "Intros, lower-thirds and loaders from the same parts."],
    ],
    palette: ["#ff5c2f", "#f1e9dc", "#2a1621", "#86bba8"],
    type: "Variable grotesque that shifts width with the motion.",
    motion: "Fold, settle, overshoot: three beats under one second.",
  },
  {
    slug: "stay-booking",
    title: "Quiet Stay",
    accentWord: "booking",
    category: "code",
    label: "Custom Code",
    concept: true,
    summary: "A booking interface for a small guesthouse that feels like looking through its windows.",
    brief: "Self-initiated study: replace a generic booking widget with a calm, spatial room picker.",
    challenge: "Dates, rooms and prices must stay clear inside an atmospheric interface.",
    approach: [
      ["Floor-plan picker", "Rooms are chosen from the building itself."],
      ["Light by season", "The interface tint follows the chosen dates."],
      ["Keyboard complete", "The whole flow works without a pointer."],
    ],
    palette: ["#efe3cf", "#2f4a3d", "#d8794b", "#1b1a17"],
    type: "Soft serif headings, plain sans for booking data.",
    motion: "Windows light up as rooms become available.",
  },
];
