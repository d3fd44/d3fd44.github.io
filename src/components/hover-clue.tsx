import { Portal } from "@ark-ui/react/portal";
import { Tooltip } from "@ark-ui/react/tooltip";
import { type MotionValue, motion, useMotionValue, useSpring } from "motion/react";
import {
  createContext,
  type PointerEvent,
  type ReactNode,
  use,
  useCallback,
  useMemo,
} from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

// Max magnetic drift (in px) toward the cursor while hovering the trigger.
const MAGNETIC_X = 18;
const MAGNETIC_Y = 8;

interface HoverClueContextValue {
  disabled: boolean;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  handlePointerMove: (event: PointerEvent<HTMLSpanElement>) => void;
  resetOffset: () => void;
}

// Context shares the magnetic spring values and pointer handlers between Trigger and Popup
// without prop drilling.
const HoverClueContext = createContext<HoverClueContextValue | null>(null);

function useHoverClue(part: string) {
  const ctx = use(HoverClueContext);
  if (!ctx) {
    throw new Error(`HoverClue.${part} must be used within <HoverClue>.`);
  }
  return ctx;
}

interface HoverClueRootProps {
  children: ReactNode;
  /** Disables hover interaction and closes the popup (e.g. once scrolled away from the headline). */
  disabled?: boolean;
}

/**
 * Magnetic hover popup built on top of Ark UI's headless `Tooltip` + `Portal` and Motion springs.
 * Appears above the trigger on hover and gently leans toward the mouse cursor while hovered.
 */
function HoverClueRoot({ children, disabled = false }: HoverClueRootProps) {
  const reducedMotion = usePrefersReducedMotion();

  // Raw pointer offsets smoothed through springs so movement feels elastic and never jittery.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 22, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 22, mass: 0.5 });

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLSpanElement>) => {
      if (disabled || reducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      // Normalize pointer position inside the word to [-1, +1] around its center.
      const relX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const relY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      rawX.set(relX * MAGNETIC_X);
      rawY.set(relY * MAGNETIC_Y);
    },
    [disabled, reducedMotion, rawX, rawY],
  );

  const resetOffset = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const context = useMemo(
    () => ({ disabled, springX, springY, handlePointerMove, resetOffset }),
    [disabled, springX, springY, handlePointerMove, resetOffset],
  );

  return (
    <HoverClueContext value={context}>
      <Tooltip.Root
        disabled={disabled}
        openDelay={60}
        closeDelay={80}
        closeOnScroll
        lazyMount
        unmountOnExit
        positioning={{ placement: "top", gutter: 14 }}
        onOpenChange={(details) => {
          if (!details.open) resetOffset();
        }}
      >
        {children}
      </Tooltip.Root>
    </HoverClueContext>
  );
}

interface HoverClueTriggerProps {
  children: ReactNode;
  className?: string;
}

function HoverClueTrigger({ children, className }: HoverClueTriggerProps) {
  const { disabled, handlePointerMove, resetOffset } = useHoverClue("Trigger");

  return (
    // `asChild` attaches Ark UI's tooltip trigger props onto our inline `<span>` instead of a `<button>`,
    // keeping valid semantics inside `<h1>`.
    <Tooltip.Trigger asChild>
      <span
        onPointerMove={handlePointerMove}
        onPointerLeave={resetOffset}
        className={cn(
          "inline-block",
          // ApertureReveal.Headline uses `pointer-events-none`; re-enable only while the headline is active.
          disabled ? "pointer-events-none" : "pointer-events-auto cursor-default",
          className,
        )}
      >
        {children}
      </span>
    </Tooltip.Trigger>
  );
}

interface HoverCluePopupProps {
  children: ReactNode;
  className?: string;
}

function HoverCluePopup({ children, className }: HoverCluePopupProps) {
  const { springX, springY } = useHoverClue("Popup");

  return (
    <Portal>
      <Tooltip.Positioner className="pointer-events-none z-50">
        <Tooltip.Content className="hover-clue-content outline-none">
          {/* Separate inner motion wrapper so spring offsets never fight Floating UI's transform on Positioner. */}
          <motion.div
            style={{ x: springX, y: springY }}
            className={cn(
              "rounded-lg border border-white/12 bg-[#12141e]/90 px-3 py-1.5 font-mono text-xs not-italic tracking-[0.02em] text-[#f4f2ed] backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.55)]",
              className,
            )}
          >
            {children}
          </motion.div>
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Portal>
  );
}

const HoverClue = Object.assign(HoverClueRoot, {
  Trigger: HoverClueTrigger,
  Popup: HoverCluePopup,
});

export {
  // oxlint-disable-next-line react/only-export-components
  HoverClue,
  HoverCluePopup,
  HoverClueRoot,
  HoverClueTrigger,
};
