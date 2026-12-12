import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines conditional CSS class names (`clsx`) and resolves conflicting
 * Tailwind utilities (`twMerge`, e.g. `px-4` overridden by `px-8`).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
