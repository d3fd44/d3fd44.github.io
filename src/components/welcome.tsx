import { useMotionValueEvent, useScroll } from "motion/react";
import { type ComponentType, type CSSProperties, useRef, useState } from "react";

import ApertureReveal from "@/components/animata/scroll/aperture-reveal";
import { Hero } from "@/components/hero";
import { HoverClue } from "@/components/hover-clue";
import SoftAurora from "@/components/react-bits/backgrounds/soft-aurora";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import {
    CONTENT_SECTIONS,
    type ContentSectionId,
    PORTFOLIO_SECTIONS,
    type PortfolioSection,
    type PortfolioSectionId,
} from "@/data/sections";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

// Shared prop shape for every naturally scrolling content section rendered below the Hero.
interface SectionViewProps {
    section: PortfolioSection;
}

// Exhaustive map (`Record<ContentSectionId, ...>`) guarantees TypeScript catches any missing section.
const SECTION_COMPONENTS: Record<ContentSectionId, ComponentType<SectionViewProps>> = {
    about: AboutSection,
    experience: ExperienceSection,
    projects: ProjectsSection,
    skills: SkillsSection,
    contact: ContactSection,
};

// Number of viewport heights used by the initial ApertureReveal pill opening + Hero fade-in.
const APERTURE_LENGTH = 3;

// Hoisted static dark-mode palette so the object isn't recreated on re-renders.
// Transparent ground lets `body`'s `#090a0f` frame the pill at the top while keeping the fixed
// `SoftAurora` backdrop visible seamlessly behind every section below.
const WELCOME_THEME_VARS = {
    "--aperture-ground": "transparent",
    "--aperture-ink": "#f4f2ed",
    "--aperture-opening": "transparent",
} as CSSProperties;

interface WelcomeProps {
    activeSectionId: PortfolioSectionId;
}

/**
 * Portfolio layout pairing Animata's `ApertureReveal` intro with natural vertical scrolling:
 * 1. Scrolling widens the `momen [pill] defdaa` aperture into a fixed `SoftAurora` backdrop
 *    and fades in `Hero`.
 * 2. Continuing to scroll moves `Hero` and every follow-up section naturally at any height,
 *    while the fixed `SoftAurora` smoothly morphs its palette to match the active section.
 */
export function Welcome({ activeSectionId }: WelcomeProps) {
    const isStatic = usePrefersReducedMotion();
    const apertureTrackRef = useRef<HTMLDivElement>(null);
    // Enables hover clues & scroll hint animation only while at the top aperture view.
    const [headlineInteractive, setHeadlineInteractive] = useState(true);
    // Releases clip-path / scale GPU layer overhead on the WebGL canvas once the pill is fully open.
    const [apertureOpened, setApertureOpened] = useState(false);
    // Enables text selection & pointer interaction on Hero once it has started fading in.
    const [heroInteractive, setHeroInteractive] = useState(false);

    // Tracks scroll progress (`0 → 1`) across the opening `ApertureReveal` track only.
    const { scrollYProgress } = useScroll({
        target: apertureTrackRef,
        offset: ["start start", "end end"],
    });

    // Only updates React state at discrete thresholds so smooth scroll frames never re-render React.
    useMotionValueEvent(scrollYProgress, "change", (progress) => {
        const atTop = progress < 0.08;
        setHeadlineInteractive((prev) => (prev === atTop ? prev : atTop));

        // `--e` finishes at `progress = 0.55`; release clip-path slightly after at `0.6`.
        const opened = progress >= 0.6;
        setApertureOpened((prev) => (prev === opened ? prev : opened));

        const heroReady = progress >= 0.65;
        setHeroInteractive((prev) => (prev === heroReady ? prev : heroReady));
    });

    const activePalette =
        (PORTFOLIO_SECTIONS.find((section) => section.id === activeSectionId) ??
            PORTFOLIO_SECTIONS[0]).aurora;

    return (
        <div className="relative">
            <div ref={apertureTrackRef} className="relative">
                <ApertureReveal
                    length={APERTURE_LENGTH}
                    fixedMedia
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

                    {/* `as="h1"` sets the main page heading semantics; splits the name across the aperture pill. */}
                    <ApertureReveal.Headline
                        as="h1"
                        className="font-mono italic text-[clamp(2rem,5.4cqw,5.5rem)] tracking-[-0.03em]"
                    >
                        <ApertureReveal.Lead>momen</ApertureReveal.Lead>
                        <ApertureReveal.Opening />
                        <ApertureReveal.Trail>
                            {/* Subtle hover easter egg linking `defdaa` to the `#d3fd44` hex color. */}
                            <HoverClue disabled={!isStatic && !headlineInteractive}>
                                <HoverClue.Trigger>defdaa</HoverClue.Trigger>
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

                    {/* Hero intro fades in as the pill finishes opening, then scrolls away naturally. */}
                    <ApertureReveal.Caption
                        className={cn(
                            "inset-0 flex items-center justify-center p-0 @max-[640px]/stage:items-center @max-[640px]/stage:justify-center group-data-static/aperture:pointer-events-auto group-data-static/aperture:self-center",
                            isStatic || heroInteractive
                                ? "pointer-events-auto select-auto"
                                : "pointer-events-none select-none",
                        )}
                    >
                        <div
                            id={isStatic ? "welcome" : undefined}
                            className="hero-reveal section-stage-pad w-full py-12"
                        >
                            <Hero />
                        </div>
                    </ApertureReveal.Caption>

                    {/* Animated scroll cue at the bottom of the stage; pauses its keyframe once scrolled away. */}
                    <ApertureReveal.Hint
                        className={
                            !isStatic && !headlineInteractive ? "aperture__hint--idle" : undefined
                        }
                    >
                        Scroll
                    </ApertureReveal.Hint>
                </ApertureReveal>

                {!isStatic && (
                    /*
                      Scroll anchor aligned with the end of the aperture reveal where `Hero` is fully visible:
                      - `SectionNav` observes `#welcome` to fade in once scrolled past the opening pill.
                      - Clicking "Welcome" in `SectionNav` glides straight to the revealed Hero.
                    */
                    <div
                        id="welcome"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-svh"
                    />
                )}
            </div>

            {/* Naturally flowing sections above the fixed SoftAurora canvas — unconstrained by viewport height. */}
            <div className="relative z-10">
                {CONTENT_SECTIONS.map((section) => {
                    const SectionView = SECTION_COMPONENTS[section.id];
                    return <SectionView key={section.id} section={section} />;
                })}
            </div>
        </div>
    );
}
