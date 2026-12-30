export const SITE = {
  clubShort: "MNTC",
  clubFull: "Maths N Tech Club",
  institute: "NIT Durgapur",
  tagline: "Beyond Infinity",
  workshopTitle: "Graphic Design & UI/UX Workshop",
  workshopShort: "GD & UI/UX Workshop",
  editionLabel: "Two-Day Hands-On Workshop",
  statusLabel: "Registrations open",
  scheduleLabel: "Date, time and venue: to be announced",
  email: "mntcnitd@gmail.com",
  instagramHandle: "@mntc.nitd",
  instagramUrl: "https://www.instagram.com/mntc.nitd/",
  facebookUrl: "https://www.facebook.com/mathsntechclub/",
  linkedinUrl: "https://www.linkedin.com/company/maths-n-tech-club-nit-durgapur/",
  websiteUrl: "https://mntcnitdgp.co.in",
  eventsUrl: "https://mntcnitdgp.co.in/events/design-and-ui-ux-workshop",
} as const;

export const STUDY_YEARS = [
  "1st",
  "2nd",
  "3rd",
  "4th",
  "5th / PG",
] as const;

export type StudyYear = (typeof STUDY_YEARS)[number];

export const EXPERIENCE_LEVELS = [
  "Beginner",
  "Intermediate",
  "Advanced",
] as const;

export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];

export const DEPARTMENTS = [
  "Computer Science & Engineering (CSE)",
  "Electronics & Communication Engineering (ECE)",
  "Electrical Engineering (EE)",
  "Mechanical Engineering (ME)",
  "Civil Engineering (CE)",
  "Chemical Engineering (CHE)",
  "Biotechnology (BT)",
  "Metallurgical & Materials Engineering (MME)",
  "Mathematics & Computing",
  "Physics",
  "Chemistry",
  "Management Studies",
  "Other",
] as const;

export const WORKSHOP_TOOLS = [
  {
    id: "photoshop",
    monogram: "Ps",
    name: "Photoshop",
    subtitle: "Photo editing, layers and posters",
    description:
      "Master masking, blend modes, retouching, and colour grading to craft bold event posters and composites.",
    accent: "#38BDF8",
    surfaceTint: "rgba(56, 189, 248, 0.10)",
    borderTint: "rgba(56, 189, 248, 0.28)",
    tags: ["Layers", "Posters", "Retouching"],
  },
  {
    id: "illustrator",
    monogram: "Ai",
    name: "Illustrator",
    subtitle: "Vector art and logos",
    description:
      "Tame the Pen tool, bezier paths, shape builders, and geometric grids to build razor-sharp logos and icons.",
    accent: "#FB923C",
    surfaceTint: "rgba(251, 146, 60, 0.10)",
    borderTint: "rgba(251, 146, 60, 0.28)",
    tags: ["Bezier", "Logos", "Vectors"],
  },
  {
    id: "indesign",
    monogram: "Id",
    name: "InDesign",
    subtitle: "Magazines and page layouts",
    description:
      "Design editorial spreads, master pages, multi-column grids, and print-ready magazines like Anveshan.",
    accent: "#F472B6",
    surfaceTint: "rgba(244, 114, 182, 0.10)",
    borderTint: "rgba(244, 114, 182, 0.28)",
    tags: ["Grids", "Editorial", "Print"],
  },
  {
    id: "figma",
    monogram: "Fig",
    name: "Figma",
    subtitle: "UI/UX screens and prototypes",
    description:
      "Move from wireframes to auto-layout components, design tokens, and clickable app prototypes.",
    accent: "#00FFDF",
    surfaceTint: "rgba(0, 255, 223, 0.08)",
    borderTint: "rgba(0, 255, 223, 0.28)",
    tags: ["Auto Layout", "UI Kits", "Prototypes"],
  },
] as const;

export const LEARNING_PILLARS = [
  {
    index: "01",
    title: "Visual Hierarchy",
    description:
      "Structure posters, decks, and interfaces so the viewer's eye lands where it matters first.",
  },
  {
    index: "02",
    title: "Colour Theory",
    description:
      "Build harmonious palettes, accessible contrast pairs, and mood-driven lighting across dark and light media.",
  },
  {
    index: "03",
    title: "Typography",
    description:
      "Pair expressive display type with clean body fonts, master scale, tracking, and editorial rhythm.",
  },
  {
    index: "04",
    title: "Interactive Prototyping",
    description:
      "Wire up real user flows, smart transitions, and clickable mobile screens ready for developer handoff.",
  },
] as const;

export const MARQUEE_ITEMS = [
  "PHOTOSHOP",
  "ILLUSTRATOR",
  "INDESIGN",
  "FIGMA",
  "COLOUR THEORY",
  "TYPOGRAPHY",
  "UI/UX",
  "POSTERS & LOGOS",
] as const;
