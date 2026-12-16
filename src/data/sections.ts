// Three-color theme fed to SoftAurora for each portfolio section.
export interface AuroraPalette {
  backgroundColor: string;
  color1: string;
  color2: string;
}

// Single source of truth for portfolio sections so the side navigation,
// page `<section>` anchors, and section aurora palettes stay in sync.
export interface PortfolioSection {
  id: string;
  label: string;
  aurora: AuroraPalette;
}

// `as const satisfies readonly PortfolioSection[]` preserves exact types while verifying the shape.
export const PORTFOLIO_SECTIONS = [
  {
    id: "welcome",
    label: "Welcome",
    // Signature ivory + twilight indigo
    aurora: {
      backgroundColor: "#0d0f17",
      color1: "#f2efe9",
      color2: "#6c8cff",
    },
  },
  {
    id: "about",
    label: "Overview",
    // Seafoam mist + arctic teal
    aurora: {
      backgroundColor: "#0a1216",
      color1: "#e6f4f1",
      color2: "#38b6c8",
    },
  },
  {
    id: "experience",
    label: "Experience",
    // Pale sage + boreal emerald
    aurora: {
      backgroundColor: "#0a1310",
      color1: "#e9f5ee",
      color2: "#34d399",
    },
  },
  {
    id: "projects",
    label: "Projects",
    // Soft lavender-ivory + amethyst violet
    aurora: {
      backgroundColor: "#100d18",
      color1: "#f2ecfa",
      color2: "#a78bfa",
    },
  },
  {
    id: "skills",
    label: "Skills & Tools",
    // Warm champagne + soft amber-copper
    aurora: {
      backgroundColor: "#140f0c",
      color1: "#faf1e4",
      color2: "#f59e6c",
    },
  },
  {
    id: "contact",
    label: "Contact",
    // Pearl rose + dusty twilight rose
    aurora: {
      backgroundColor: "#120d14",
      color1: "#f5edf2",
      color2: "#d97ba8",
    },
  },
] as const satisfies readonly PortfolioSection[];

// Literal union of valid section IDs derived automatically from `PORTFOLIO_SECTIONS`.
export type PortfolioSectionId = (typeof PORTFOLIO_SECTIONS)[number]["id"];
export type ContentSectionId = Exclude<PortfolioSectionId, "welcome">;

// Sections rendered after the Welcome slide.
export const CONTENT_SECTIONS = PORTFOLIO_SECTIONS.filter(
  (section): section is Extract<(typeof PORTFOLIO_SECTIONS)[number], { id: ContentSectionId }> =>
    section.id !== "welcome",
);
