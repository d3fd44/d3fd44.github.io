import { Toc } from "@ark-ui/react/toc";
import Lenis from "lenis";
import { type MouseEvent, useEffect, useState } from "react";

import { PORTFOLIO_SECTIONS, type PortfolioSectionId } from "@/data/sections";
import { cn } from "@/lib/utils";

// Ark UI `Toc` expects `{ value, depth }` items where `value` matches each section's DOM `id`.
const TOC_ITEMS = PORTFOLIO_SECTIONS.map((section) => ({
  value: section.id,
  depth: 2,
  label: section.label,
}));

interface SectionNavProps {
  /** Notifies the parent when the active scrolled section changes so background palettes stay in sync. */
  onActiveSectionChange?: (sectionId: PortfolioSectionId) => void;
}

/**
 * Floating left-side section navigation built on top of Ark UI's headless `Toc` compound component.
 * - Hidden during the initial aperture zoom; fades in once scrolled into the Welcome hero and below.
 * - Tracks the active section automatically across variable-height sections and smoothly scrolls via Lenis.
 */
export function SectionNav({ onActiveSectionChange }: SectionNavProps) {
  const [visible, setVisible] = useState(false);

  // Clear any lingering `#welcome` (or old `#hero`) hash so refreshes start at the aperture opening.
  useEffect(() => {
    if (window.location.hash === "#welcome" || window.location.hash === "#hero") {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      const lenis = Lenis.get(document.documentElement);
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  }, []);

  // Show the side nav only after scrolling past the aperture reveal zoom into `#welcome` (and below).
  // Uses IntersectionObserver instead of a scroll listener so zero layout reads run per scroll frame.
  useEffect(() => {
    const welcomeEl = document.getElementById("welcome");
    if (!welcomeEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const thresholdY = entry.rootBounds?.bottom ?? window.innerHeight * 0.5;
        // Visible while `#welcome` intersects the top 50% band OR has already scrolled above it (into later sections).
        const isPastAperture = entry.isIntersecting || entry.boundingClientRect.top <= thresholdY;
        setVisible(isPastAperture);
        if (!isPastAperture) {
          onActiveSectionChange?.("welcome");
          if (window.location.hash) {
            window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
          }
        }
      },
      { rootMargin: "0px 0px -50% 0px", threshold: 0 },
    );

    observer.observe(welcomeEl);
    return () => observer.disconnect();
  }, [onActiveSectionChange]);

  // Intercepts link clicks after Ark UI updates its active state so Lenis glides smoothly
  // to the target section anchor instead of jumping abruptly.
  const handleLinkClick = (sectionId: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const lenis = Lenis.get(document.documentElement);
    if (lenis) {
      lenis.scrollTo(`#${sectionId}`, { duration: 0.9 });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Toc.Root
      items={TOC_ITEMS}
      // Highlight only the single active section at any scroll position.
      multiple={false}
      autoScroll={false}
      // 20% upper-center band switches active nav + aurora palette as each section claims the screen.
      rootMargin="-30% 0% -50% 0%"
      onActiveChange={({ activeIds }) => {
        const nextId = activeIds[0] as PortfolioSectionId | undefined;
        if (nextId) onActiveSectionChange?.(nextId);
      }}
      className={cn(
        "fixed top-1/2 left-6 z-40 hidden -translate-y-1/2 md:block xl:left-10",
        "transition-[opacity,transform] duration-500 ease-out",
        visible
          ? "pointer-events-auto translate-x-0 opacity-100"
          : "pointer-events-none -translate-x-4 opacity-0",
      )}
    >
      <Toc.Nav>
        {/* Screen-reader label required by Ark UI's `aria-labelledby` without showing a visible header. */}
        <Toc.Title className="sr-only">Sections</Toc.Title>
        <Toc.List className="m-0 flex list-none flex-col gap-3.5 p-0 xl:gap-4">
          {TOC_ITEMS.map((item) => (
            <Toc.Item key={item.value} item={item}>
              {/*
                Ark UI attaches `data-active` and `aria-current="location"` to the active link,
                so Tailwind's `data-active:` variant styles the current section automatically.
              */}
              <Toc.Link
                href={`#${item.value}`}
                onClick={handleLinkClick(item.value)}
                className={cn(
                  "inline-block whitespace-nowrap bg-transparent font-medium text-sm leading-tight tracking-[-0.01em] text-[#6d7a9c] no-underline lg:text-[15px] xl:text-base",
                  "transition-colors duration-200 ease-out",
                  "hover:text-[#cfd6e6]",
                  "data-active:text-[#f4f2ed]",
                  "focus-visible:rounded-xs focus-visible:text-[#f4f2ed] focus-visible:outline-1 focus-visible:outline-[#6c8cff]/70 focus-visible:outline-offset-4",
                )}
              >
                {item.label}
              </Toc.Link>
            </Toc.Item>
          ))}
        </Toc.List>
      </Toc.Nav>
    </Toc.Root>
  );
}
