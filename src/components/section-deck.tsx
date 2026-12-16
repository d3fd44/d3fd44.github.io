import { type MotionStyle, type MotionValue, motion, useMotionValueEvent } from "motion/react";
import {
  type CSSProperties,
  createContext,
  type ReactNode,
  use,
  useMemo,
  useState,
} from "react";

import { cn } from "@/lib/utils";

// Shared state for all `<SectionDeck.Slide>` children without prop drilling.
interface SectionDeckContextValue {
  activeIndex: number;
  slideCount: number;
}

// Per-slide visibility exposed to descendants (e.g. deferring heavy WebGL work until nearby).
// Defaults to visible so reduced-motion static renders outside `<SectionDeck>` work automatically.
interface SectionSlideState {
  isActive: boolean;
  isNearby: boolean;
}

const SectionDeckContext = createContext<SectionDeckContextValue | null>(null);
const SectionSlideContext = createContext<SectionSlideState>({ isActive: true, isNearby: true });

function useSectionDeck() {
  const ctx = use(SectionDeckContext);
  if (!ctx) {
    throw new Error("SectionDeck.Slide must be used within <SectionDeck>.");
  }
  return ctx;
}

function useSectionSlideState() {
  return use(SectionSlideContext);
}

interface SectionDeckRootProps {
  /** Continuous scroll position (`0` = first slide, `slideCount - 1` = last slide). */
  deckProgress: MotionValue<number>;
  slideCount: number;
  children: ReactNode;
  className?: string;
}

function SectionDeckRoot({ deckProgress, slideCount, children, className }: SectionDeckRootProps) {
  // `-1` means we are still in the initial aperture opening (no slide is visible/interactive yet).
  // Only updates React state at slide boundaries so smooth scroll frames stay CSS-only.
  const [activeIndex, setActiveIndex] = useState(-1);

  useMotionValueEvent(deckProgress, "change", (latest) => {
    // Keep all slides non-interactive until the first slide has actually faded in (`latest >= -0.55`).
    const next =
      latest < -0.55 ? -1 : Math.min(slideCount - 1, Math.max(0, Math.round(latest)));
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const context = useMemo(() => ({ activeIndex, slideCount }), [activeIndex, slideCount]);

  return (
    <SectionDeckContext value={context}>
      <motion.div
        className={cn("pointer-events-none relative size-full", className)}
        style={{ "--deck": deckProgress } as MotionStyle}
      >
        {children}
      </motion.div>
    </SectionDeckContext>
  );
}

interface SectionDeckSlideProps {
  index: number;
  children: ReactNode;
  className?: string;
}

function SectionDeckSlide({ index, children, className }: SectionDeckSlideProps) {
  const { activeIndex, slideCount } = useSectionDeck();
  const isActive = activeIndex === index;
  // Only promote the active slide and its immediate neighbors to GPU layers; far-away slides stay hidden.
  const isNearby = activeIndex === -1 ? index === 0 : Math.abs(index - activeIndex) <= 1;
  const isFirst = index === 0;
  const isLast = index === slideCount - 1;
  const slideState = useMemo(() => ({ isActive, isNearby }), [isActive, isNearby]);

  return (
    <SectionSlideContext value={slideState}>
      <div
        data-first={isFirst ? "" : undefined}
        data-last={isLast ? "" : undefined}
        data-nearby={isNearby ? "" : undefined}
        aria-hidden={!isActive}
        style={{ "--slide": index } as CSSProperties}
        className={cn(
          "deck-slide section-stage-pad absolute inset-0 flex items-center justify-center",
          isActive ? "pointer-events-auto select-auto" : "pointer-events-none select-none",
          className,
        )}
      >
        {children}
      </div>
    </SectionSlideContext>
  );
}

// Compound component export (`<SectionDeck>` + `<SectionDeck.Slide>`).
const SectionDeck = Object.assign(SectionDeckRoot, {
  Slide: SectionDeckSlide,
});

export {
  // oxlint-disable-next-line react/only-export-components
  SectionDeck,
  SectionDeckRoot,
  SectionDeckSlide,
  // oxlint-disable-next-line react/only-export-components
  useSectionSlideState,
};
