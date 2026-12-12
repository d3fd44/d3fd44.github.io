import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";
import { useEffect } from "react";
import "lenis/dist/lenis.css";

/**
 * Smooths stepped mouse-wheel scrolling using Lenis and syncs it to Motion's
 * animation frame loop so scroll-driven sections (like ApertureReveal) feel fluid.
 * Renders nothing to the DOM (`return null`) — mount once near the root of the app.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.14, allowNestedScroll: true });

    // Drive Lenis from Motion's frame loop so scroll position and animations share one clock.
    const update = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(update, true);

    // Cleanup runs when the component unmounts, preventing leaked animation frames.
    return () => {
      cancelFrame(update);
      lenis.destroy();
    };
  }, []);

  return null;
}
