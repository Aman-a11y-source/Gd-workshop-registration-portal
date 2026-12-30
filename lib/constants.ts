export const SITE = {
  clubShort: "MNTC",
  clubFull: "Maths N Tech Club",
  institute: "NIT Durgapur",
  tagline: "Beyond Infinity",
  workshopTitle: "Graphic Design & UI/UX Workshop",
  workshopShort: "GD & UI/UX Workshop",
  editionLabel: "Two-Day Hands-On Workshop",
  statusLabel: "Registrations open",
  dateLabel: "23–24 Jan 2027",
  scheduleLabel: "23–24 Jan 2027 · Time & venue to be announced",
  email: "mntcnitd@gmail.com",
  instagramHandle: "@mntc.nitd",
  instagramUrl: "https://www.instagram.com/mntc.nitd/",
  facebookUrl: "https://www.facebook.com/mathsntechclub/",
  linkedinUrl: "https://www.linkedin.com/company/maths-n-tech-club-nit-durgapur/",
  websiteUrl: "https://mntcnitdgp.co.in",
  eventsUrl: "https://mntcnitdgp.co.in/events/design-and-ui-ux-workshop",
} as const;

export const STUDY_YEARS = ["1st", "2nd", "3rd"] as const;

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
] as const;

export const WORKSHOP_TOOLS = [
  {
    id: "photoshop",
    monogram: "Ps",
    name: "Photoshop",
    subtitle: "Photo editing, layers & posters",
    description:
      "Master masking, blend modes, retouching, halftones, and colour grading to craft bold event posters and composites.",
    accent: "#00C2D1",
    bg: "#E0FAFC",
    ink: "#0E3B43",
    spec: "RASTER · 300 DPI",
    tags: ["Layers", "Posters", "Retouching"],
  },
  {
    id: "illustrator",
    monogram: "Ai",
    name: "Illustrator",
    subtitle: "Vector art & geometric logos",
    description:
      "Tame the Pen tool, bezier paths, shape builders, and grid systems to build razor-sharp brand marks and custom icons.",
    accent: "#FFB820",
    bg: "#FFF5DB",
    ink: "#4A2E00",
    spec: "VECTOR · SVG / EPS",
    tags: ["Bezier", "Logos", "Vectors"],
  },
  {
    id: "indesign",
    monogram: "Id",
    name: "InDesign",
    subtitle: "Magazines & page layouts",
    description:
      "Design editorial spreads, master pages, multi-column baseline grids, and print-ready magazines like Anveshan.",
    accent: "#FF3B9A",
    bg: "#FFE3F1",
    ink: "#540B2E",
    spec: "EDITORIAL · CMYK",
    tags: ["Grids", "Spreads", "Print"],
  },
  {
    id: "figma",
    monogram: "Fig",
    name: "Figma",
    subtitle: "UI/UX screens & prototypes",
    description:
      "Move from wireframes to auto-layout components, design tokens, and clickable mobile app prototypes.",
    accent: "#38E57C",
    bg: "#E0FBEA",
    ink: "#0B3D1F",
    spec: "INTERFACE · PROTOTYPE",
    tags: ["Auto Layout", "UI Kits", "Flows"],
  },
] as const;

export const LEARNING_PILLARS = [
  {
    index: "01",
    title: "Visual Hierarchy",
    description:
      "Guide the viewer's eye through contrast, scale, alignment, and deliberate negative space.",
    swatch: "#38E57C",
  },
  {
    index: "02",
    title: "Colour Theory",
    description:
      "Build harmonious palettes, accessible contrast pairs, and print-vs-screen CMYK/RGB thinking.",
    swatch: "#FF3B9A",
  },
  {
    index: "03",
    title: "Typography",
    description:
      "Pair expressive display type with clean body fonts, master optical tracking, rhythm, and grids.",
    swatch: "#FFB820",
  },
  {
    index: "04",
    title: "Interactive Prototyping",
    description:
      "Turn static frames into clickable mobile flows, smart transitions, and dev-ready design systems.",
    swatch: "#00C2D1",
  },
] as const;

export const CLUB_POSTERS = [
  {
    src: "/posters/DESIGN-UIUX-WORKSHOP-2026.webp",
    title: "Design & UI/UX Workshop",
  },
  {
    src: "/posters/BUDGET-BATTLE-2026.webp",
    title: "Budget Battle",
  },
  {
    src: "/posters/MERGERS-4.webp",
    title: "Mergers Alliance 4.0",
  },
  {
    src: "/posters/MATRIX-2026.webp",
    title: "Matrix",
  },
  {
    src: "/posters/CARNIVAL-RIDE-2026.webp",
    title: "Carnival Ride",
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
