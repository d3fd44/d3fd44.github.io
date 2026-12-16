import { createContext, type ReactNode, use, useMemo } from "react";

import type { PortfolioSection } from "@/data/sections";
import { cn } from "@/lib/utils";

interface SectionFrameContextValue {
  headingId: string;
  label: string;
}

// Shares heading id & title across `<SectionFrame.*>` parts without prop drilling.
const SectionFrameContext = createContext<SectionFrameContextValue | null>(null);

function useSectionFrame(part: string) {
  const ctx = use(SectionFrameContext);
  if (!ctx) {
    throw new Error(`SectionFrame.${part} must be used within <SectionFrame>.`);
  }
  return ctx;
}

interface SectionFrameRootProps {
  section: PortfolioSection;
  /** Used in reduced-motion static mode where sections stack vertically as normal landmarks. */
  asStaticSection?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * Shared layout container for portfolio content sections.
 * Works both inside `<SectionDeck.Slide>` (crossfading in place) and as a standalone
 * full-height `<section>` when `prefers-reduced-motion` is enabled.
 */
function SectionFrameRoot({
  section,
  asStaticSection = false,
  children,
  className,
}: SectionFrameRootProps) {
  const headingId = `${section.id}-heading`;
  const context = useMemo(() => ({ headingId, label: section.label }), [headingId, section.label]);

  const inner = (
    <div className={cn("mx-auto flex w-full max-w-4xl flex-col gap-8 sm:gap-10", className)}>
      {children}
    </div>
  );

  return (
    <SectionFrameContext value={context}>
      {asStaticSection ? (
        <section
          id={section.id}
          aria-labelledby={headingId}
          className="section-stage-pad flex min-h-svh w-full items-center py-24"
        >
          {inner}
        </section>
      ) : (
        <section aria-labelledby={headingId} className="w-full">
          {inner}
        </section>
      )}
    </SectionFrameContext>
  );
}

interface SectionFrameHeadingProps {
  children?: ReactNode;
  /** Optional custom id so multi-heading sections don't duplicate the primary `headingId`. */
  id?: string;
  className?: string;
}

function SectionFrameHeading({ children, id, className }: SectionFrameHeadingProps) {
  const { headingId, label } = useSectionFrame("Heading");

  return (
    <h2
      id={id ?? headingId}
      className={cn(
        "m-0 font-semibold text-3xl tracking-[-0.03em] text-[#f4f2ed] sm:text-4xl md:text-5xl",
        className,
      )}
    >
      {children ?? label}
    </h2>
  );
}

interface SectionFrameBodyProps {
  children: ReactNode;
  className?: string;
}

function SectionFrameBody({ children, className }: SectionFrameBodyProps) {
  useSectionFrame("Body");
  return <div className={cn("w-full", className)}>{children}</div>;
}

const SectionFrame = Object.assign(SectionFrameRoot, {
  Heading: SectionFrameHeading,
  Body: SectionFrameBody,
});

export {
  // oxlint-disable-next-line react/only-export-components
  SectionFrame,
  SectionFrameBody,
  SectionFrameHeading,
  SectionFrameRoot,
};
