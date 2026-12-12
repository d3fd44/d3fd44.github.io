import type { PortfolioSection } from "@/data/sections";

interface SectionPlaceholderProps {
  section: PortfolioSection;
  /** Used in reduced-motion static mode where sections stack vertically as normal landmarks. */
  asStaticSection?: boolean;
}

/**
 * Minimal placeholder section with just its heading.
 * Normally rendered inside `<SectionDeck.Slide>` so it crossfades in place;
 * falls back to a standard full-height `<section>` when `prefers-reduced-motion` is enabled.
 */
export function SectionPlaceholder({ section, asStaticSection = false }: SectionPlaceholderProps) {
  const heading = (
    <div className="mx-auto w-full max-w-4xl">
      <h2
        id={`${section.id}-heading`}
        className="m-0 font-semibold text-4xl tracking-[-0.03em] text-[#f4f2ed] sm:text-5xl md:text-6xl"
      >
        {section.label}
      </h2>
    </div>
  );

  if (asStaticSection) {
    return (
      <section
        id={section.id}
        aria-labelledby={`${section.id}-heading`}
        className="flex min-h-svh w-full items-center px-6 py-24 md:pl-56 lg:pl-68 xl:pl-76 2xl:px-6"
      >
        {heading}
      </section>
    );
  }

  return (
    <section aria-labelledby={`${section.id}-heading`} className="w-full">
      {heading}
    </section>
  );
}
