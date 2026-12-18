import { createContext, type ReactNode, type Ref, use, useMemo } from "react";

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
  children: ReactNode;
  className?: string;
  /** Optional classes on the outer `<section>` landmark (e.g. extra spacing or min-height). */
  sectionClassName?: string;
  /** React 19 allows passing `ref` as a regular prop without `forwardRef`. */
  ref?: Ref<HTMLElement>;
}

/**
 * Shared semantic `<section>` layout container for naturally scrolling portfolio sections.
 * Keeps horizontal nav clearance (`section-stage-pad`) and generous vertical breathing room
 * while allowing each section to grow or shrink naturally to fit its content.
 */
function SectionFrameRoot({
  section,
  children,
  className,
  sectionClassName,
  ref,
}: SectionFrameRootProps) {
  const headingId = `${section.id}-heading`;
  const context = useMemo(() => ({ headingId, label: section.label }), [headingId, section.label]);

  return (
    <SectionFrameContext value={context}>
      <section
        ref={ref}
        id={section.id}
        aria-labelledby={headingId}
        className={cn(
          "section-stage-pad flex w-full items-center py-24 sm:py-32",
          sectionClassName,
        )}
      >
        <div className={cn("mx-auto flex w-full max-w-4xl flex-col gap-8 sm:gap-10", className)}>
          {children}
        </div>
      </section>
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
