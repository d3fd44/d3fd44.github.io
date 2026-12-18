import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  type SimpleIcon,
  siApachekafka,
  siC,
  siCplusplus,
  siCurl,
  siDocker,
  siDotnet,
  siExpress,
  siFastapi,
  siGit,
  siGnubash,
  siJavascript,
  siKeycloak,
  siLinux,
  siNginx,
  siPython,
  siRust,
  siSlint,
  siWireshark,
} from "simple-icons";

import InfiniteSpiral, {
  type InfiniteSpiralItem,
} from "@/components/react-bits/components/infinite-spiral";
import { SectionFrame } from "@/components/section-frame";
import { SKILLS_OVERVIEW } from "@/data/resume";
import type { PortfolioSection } from "@/data/sections";

interface SkillIconEntry {
  id: string;
  label: string;
  icon: SimpleIcon;
}

// Curated tools, languages, and frameworks from the CV rendered with official Simple Icons paths
// (tree-shaken by Vite so only these SVG paths end up in the production bundle).
const SKILL_ICONS: readonly SkillIconEntry[] = [
  { id: "c", label: "C", icon: siC },
  { id: "cpp", label: "C++", icon: siCplusplus },
  { id: "rust", label: "Rust", icon: siRust },
  { id: "python", label: "Python", icon: siPython },
  { id: "js", label: "JS", icon: siJavascript },
  { id: "dotnet", label: ".NET", icon: siDotnet },
  { id: "fastapi", label: "FastAPI", icon: siFastapi },
  { id: "express", label: "Express", icon: siExpress },
  { id: "slint", label: "Slint", icon: siSlint },
  { id: "linux", label: "Linux", icon: siLinux },
  { id: "bash", label: "Bash", icon: siGnubash },
  { id: "docker", label: "Docker", icon: siDocker },
  { id: "git", label: "Git", icon: siGit },
  { id: "wireshark", label: "Wireshark", icon: siWireshark },
  { id: "curl", label: "curl", icon: siCurl },
  { id: "nginx", label: "NGINX", icon: siNginx },
  { id: "kafka", label: "Kafka", icon: siApachekafka },
  { id: "keycloak", label: "Keycloak", icon: siKeycloak },
];

// Renders a single floating icon + label inside the 3D InfiniteSpiral slot.
function SkillSpiralTile({ entry }: { entry: SkillIconEntry }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 p-2.5 text-[#faf1e4] transition-colors duration-200 hover:text-[#f59e6c]">
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-7 shrink-0 fill-current"
      >
        <path d={entry.icon.path} />
      </svg>
      <span className="font-mono text-[10px] leading-none tracking-[0.02em] text-[#cfd6e6]/80">
        {entry.label}
      </span>
    </div>
  );
}

// Hoisted outside the component so `items` keeps a stable reference and InfiniteSpiral's
// animation effect does not tear down and restart on re-renders.
const SPIRAL_ITEMS: InfiniteSpiralItem[] = SKILL_ICONS.map((entry) => ({
  id: entry.id,
  label: entry.label,
  alt: entry.icon.title,
  content: <SkillSpiralTile entry={entry} />,
}));

// Enable drag + scroll spinning on mouse/trackpad devices, while keeping touch scrolling
// unobstructed on phones (`touchAction: "pan-x"` in drag mode would block vertical touch scroll).
function useFinePointer() {
  const [fine, setFine] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(pointer: fine)").matches : true,
  );

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const onChange = (event: MediaQueryListEvent) => setFine(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return fine;
}

interface SkillsSectionProps {
  section: PortfolioSection;
}

/**
 * Two-column Skills section pairing a concise specialization overview with React Bits'
 * 3D `InfiniteSpiral` showcasing SVG icons for languages, frameworks, and tools.
 */
export function SkillsSection({ section }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  // Pause the 3D spiral loop while scrolled away from the Skills section.
  const isNearby = useInView(sectionRef, { margin: "250px 0px 250px 0px" });
  const finePointer = useFinePointer();

  return (
    <SectionFrame
      ref={sectionRef}
      section={section}
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] lg:gap-12"
    >
      <div className="flex flex-col gap-6 sm:gap-8">
        <SectionFrame.Heading />
        <p className="m-0 max-w-xl text-base leading-relaxed text-[#cfd6e6] sm:text-lg sm:leading-relaxed">
          {SKILLS_OVERVIEW}
        </p>
      </div>

      {/* Generous vertical runway on desktop while keeping the section naturally sized. */}
      <SectionFrame.Body className="h-[300px] sm:h-[360px] lg:h-[72svh] lg:min-h-[480px] lg:max-h-[760px]">
        <InfiniteSpiral
          items={SPIRAL_ITEMS}
          animationMode={finePointer ? "all" : "auto"}
          paused={!isNearby}
          speed={0.26}
          radius={145}
          cardWidth={92}
          cardHeight={92}
          verticalSpacing={64}
          cardsPerTurn={8}
          cardRadius={16}
          centerScale={1.16}
          edgeFade={0.25}
          edgeBlur={3}
          pauseOnHover
          // Override InfiniteSpiral's default card box (fill, border, drop shadow) and skip
          // `backdrop-blur` / container `mask-image` so the spiral floats cleanly over the aurora.
          cardClassName="border-0 border-transparent bg-transparent shadow-none"
        />
      </SectionFrame.Body>
    </SectionFrame>
  );
}
