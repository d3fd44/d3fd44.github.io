import { useSyncExternalStore } from "react";

/**
 * Listens for OS/browser "Reduce Motion" preference changes.
 * React passes `callback` in so the component re-renders only when the media query changes.
 */
function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
  }

  // Fallback for older Safari versions that use addListener/removeListener.
  const legacyMq = mq as MediaQueryList & {
    addListener: (listener: () => void) => void;
    removeListener: (listener: () => void) => void;
  };
  legacyMq.addListener(callback);
  return () => legacyMq.removeListener(callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Returns `true` when the user has enabled "Reduce Motion" in their OS/browser settings.
 * `useSyncExternalStore` safely syncs React with a browser API external to React state.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}
