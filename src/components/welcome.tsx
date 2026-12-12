import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { type CSSProperties, useRef, useState } from "react";

import ApertureReveal from "@/components/animata/scroll/aperture-reveal";
import { Hero } from "@/components/hero";
import { HoverClue } from "@/components/hover-clue";
import SoftAurora from "@/components/react-bits/backgrounds/soft-aurora";
import { SectionDeck } from "@/components/section-deck";
import { SectionPlaceholder } from "@/components/section-placeholder";
import { PLACEHOLDER_SECTIONS, PORTFOLIO_SECTIONS } from "@/data/sections";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

// Number of viewport heights used by the initial ApertureReveal opening + Hero reveal.
const APERTURE_LENGTH = 3;
// Extra viewport heights to hold the sticky stage pinned for the remaining section slides.
const DECK_HOLD_LENGTH = PLACEHOLDER_SECTIONS.length;
// Total scroll travel (in viewports) across the entire wrapper (`height - 1 viewport`).
const TOTAL_SCROLL_STEPS = APERTURE_LENGTH + DECK_HOLD_LENGTH - 1;

// Hoisted static dark-mode palette so the object isn't recreated on re-renders.
// `--aperture-opening` stays transparent so only the opaque WebGL canvas is clipped (no 1px border).
const WELCOME_THEME_VARS = {
    "--aperture-ground": "#090a0f",
    "--aperture-ink": "#f4f2ed",
    "--aperture-opening": "transparent",
} as CSSProperties;

/**
 * Portfolio stage built on top of Animata's `ApertureReveal` compound component:
 * 1. Scrolling opens the pill aperture into React Bits' `SoftAurora` shader.
 * 2. Once fully open, `Hero` and each follow-up section crossfade in and out in place
 *    inside the pinned stage (no visual scrolling between sections).
 */
export function Welcome() {
    const isStatic = usePrefersReducedMotion();
    const deckTrackRef = useRef<HTMLDivElement>(null);
    const [activeSectionIndex, setActiveSectionIndex] = useState(0);
    // Enables hover clues & scroll hint animation only while at the top aperture view.
    const [headlineInteractive, setHeadlineInteractive] = useState(true);
    // Releases clip-path / scale GPU layer overhead on the WebGL canvas once the pill is fully open.
    const [apertureOpened, setApertureOpened] = useState(false);

    // Maps overall scroll progress (0 → 1) into continuous slide coordinates (`0` = Hero, `1` = About, ...).
    const { scrollYProgress } = useScroll({
        target: deckTrackRef,
        offset: ["start start", "end end"],
    });
    const deckProgress = useTransform(
        scrollYProgress,
        (p) => p * TOTAL_SCROLL_STEPS - (APERTURE_LENGTH - 1),
    );

    // Only updates React state at discrete thresholds so smooth scroll frames never re-render React.
    useMotionValueEvent(deckProgress, "change", (latest) => {
        const next = Math.min(PORTFOLIO_SECTIONS.length - 1, Math.max(0, Math.round(latest)));
        setActiveSectionIndex((prev) => (prev === next ? prev : next));

        const atTop = latest < -1.85;
        setHeadlineInteractive((prev) => (prev === atTop ? prev : atTop));

        // `--e` finishes at `y = 110svh` (`latest = -0.9`); release clip-path slightly after at `-0.8`.
        const opened = latest >= -0.8;
        setApertureOpened((prev) => (prev === opened ? prev : opened));
    });

    const activePalette = PORTFOLIO_SECTIONS[activeSectionIndex].aurora;

    return (
        <div ref={deckTrackRef} className="relative">
            <ApertureReveal
                length={APERTURE_LENGTH}
                holdLength={isStatic ? 0 : DECK_HOLD_LENGTH}
                style={WELCOME_THEME_VARS}
            >
                <ApertureReveal.Media data-opened={apertureOpened ? "" : undefined}>
                    {/* Active section's 3-color palette; SoftAurora smoothly glides RGB channels on the GPU. */}
                    <SoftAurora
                        className="absolute inset-0"
                        backgroundColor={activePalette.backgroundColor}
                        color1={activePalette.color1}
                        color2={activePalette.color2}
                        speed={0.32}
                        colorSpeed={0.4}
                        scale={1.35}
                        brightness={0.32}
                        opacity={0.7}
                        noiseFrequency={2.2}
                        noiseAmplitude={0.65}
                        bandHeight={0.5}
                        bandSpread={1.55}
                        layerOffset={0.35}
                        spectrum={0.35}
                        tilt={-8}
                        enableMouseInteraction
                        mouseInfluence={0.14}
                        clickPulse={false}
                    />
                </ApertureReveal.Media>

                {/* `as="h1"` sets the main page heading semantics; `font-mono` uses JetBrains Mono for the handle. */}
                <ApertureReveal.Headline
                    as="h1"
                    className="font-mono italic text-[clamp(2rem,5.4cqw,5.5rem)] tracking-[-0.03em]"
                >
                    <ApertureReveal.Lead>
                        <HoverClue disabled={!isStatic && !headlineInteractive}>
                            <HoverClue.Trigger>whoami</HoverClue.Trigger>
                            <HoverClue.Popup>momen</HoverClue.Popup>
                        </HoverClue>
                    </ApertureReveal.Lead>
                    <ApertureReveal.Opening />
                    <ApertureReveal.Trail>
                        <HoverClue disabled={!isStatic && !headlineInteractive}>
                            <HoverClue.Trigger>d3fd44</HoverClue.Trigger>
                            <HoverClue.Popup>
                                <span className="inline-flex items-center gap-2">
                                    <span
                                        aria-hidden="true"
                                        className="size-3 rounded-[3px] bg-[#d3fd44] shadow-[0_0_10px_rgba(211,253,68,0.45)]"
                                    />
                                    <span>#d3fd44</span>
                                </span>
                            </HoverClue.Popup>
                        </HoverClue>
                    </ApertureReveal.Trail>
                </ApertureReveal.Headline>

                {/* Pinned full-stage overlay holding Hero + every crossfading portfolio section slide. */}
                <ApertureReveal.Caption className="pointer-events-none inset-0 p-0 group-data-static/aperture:pointer-events-auto group-data-static/aperture:self-center group-data-static/aperture:p-[clamp(20px,5cqw,64px)]">
                    {isStatic ? (
                        <div id="welcome" className="w-full">
                            <Hero />
                        </div>
                    ) : (
                        <SectionDeck
                            deckProgress={deckProgress}
                            slideCount={PORTFOLIO_SECTIONS.length}
                        >
                            <SectionDeck.Slide index={0}>
                                <Hero />
                            </SectionDeck.Slide>
                            {PLACEHOLDER_SECTIONS.map((section, idx) => (
                                <SectionDeck.Slide key={section.id} index={idx + 1}>
                                    <SectionPlaceholder section={section} />
                                </SectionDeck.Slide>
                            ))}
                        </SectionDeck>
                    )}
                </ApertureReveal.Caption>

                {/* Animated scroll cue at the bottom of the stage; pauses its keyframe once scrolled away. */}
                <ApertureReveal.Hint
                    className={!isStatic && !headlineInteractive ? "aperture__hint--idle" : undefined}
                >
                    Scroll
                </ApertureReveal.Hint>
            </ApertureReveal>

            {isStatic ? (
                /* Reduced motion: stack follow-up sections normally so every section stays readable without scrubbing. */
                PLACEHOLDER_SECTIONS.map((section) => (
                    <SectionPlaceholder key={section.id} section={section} asStaticSection />
                ))
            ) : (
                /*
                  Invisible scroll anchors aligned with each slide's seat along the tall track:
                  - Ark UI `Toc` observes these IDs to highlight the active section automatically.
                  - Clicking any link in `SectionNav` smoothly scrolls to the exact slide position.
                */
                PORTFOLIO_SECTIONS.map((section, index) => (
                    <div
                        key={section.id}
                        id={section.id}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 h-svh"
                        style={{ top: `${(APERTURE_LENGTH - 1 + index) * 100}svh` }}
                    />
                ))
            )}
        </div>
    );
}
