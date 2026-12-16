import { type CSSProperties, useEffect, useState } from "react";

import Folder, { type FolderEntry } from "@/components/react-bits/components/folder";
import { useSectionSlideState } from "@/components/section-deck";
import { SectionFrame } from "@/components/section-frame";
import { PROJECTS, PROJECTS_PUNCHLINE, type ProjectItem } from "@/data/resume";
import type { PortfolioSection } from "@/data/sections";

// Sizing tokens scaled off Folder's `--folder-scale` CSS variable so cards stay
// proportional across mobile/desktop sizes and when zoomed on click.
const CARD_PADDING: CSSProperties = {
  padding: "calc(10px * var(--folder-scale))",
  gap: "calc(4px * var(--folder-scale))",
};

const CARD_META_STYLE: CSSProperties = {
  fontSize: "calc(6px * var(--folder-scale))",
  letterSpacing: "0.06em",
};

const CARD_TITLE_STYLE: CSSProperties = {
  fontSize: "calc(9.5px * var(--folder-scale))",
  lineHeight: 1.15,
};

const CARD_ROLE_STYLE: CSSProperties = {
  fontSize: "calc(6.2px * var(--folder-scale))",
};

const CARD_SUMMARY_STYLE: CSSProperties = {
  fontSize: "calc(6.7px * var(--folder-scale))",
  marginTop: "calc(3px * var(--folder-scale))",
  lineHeight: 1.38,
};

const CARD_STACK_STYLE: CSSProperties = {
  fontSize: "calc(5.8px * var(--folder-scale))",
  paddingTop: "calc(5px * var(--folder-scale))",
  borderTopWidth: "calc(0.6px * var(--folder-scale))",
  columnGap: "calc(6px * var(--folder-scale))",
  rowGap: "calc(2px * var(--folder-scale))",
  lineHeight: 1.3,
};

/**
 * Custom document page rendered inside React Bits' `Folder` card slot.
 * Because `Folder` applies a 3D zoom transform on click, every dimension scales off `--folder-scale`.
 */
function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article
      className="box-border flex h-full flex-col text-left text-[#161224]"
      style={CARD_PADDING}
    >
      <span className="font-mono uppercase text-[#6e5aa8]" style={CARD_META_STYLE}>
        {project.status}
      </span>

      <h3 className="m-0 font-semibold tracking-[-0.02em] text-[#141022]" style={CARD_TITLE_STYLE}>
        {project.name}
      </h3>

      <span className="font-mono text-[#5d4c8e]" style={CARD_ROLE_STYLE}>
        {project.role}
      </span>

      <p className="mb-0 text-[#2e2940]" style={CARD_SUMMARY_STYLE}>
        {project.summary}
      </p>

      <div
        className="mt-auto flex flex-wrap border-solid border-0 border-[#161224]/12 font-mono text-[#5c517a]"
        style={CARD_STACK_STYLE}
      >
        {project.stack.map((tech) => (
          <span key={tech} className="whitespace-nowrap">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

// Hoisted outside the component so `items` keeps a stable reference across re-renders
// (prevents Folder from needlessly rebuilding its internal item entries).
const PROJECT_FOLDER_ITEMS: FolderEntry[] = PROJECTS.map((project) => ({
  content: <ProjectCard key={project.id} project={project} />,
}));

// Picks a folder scale that stays clear of the left nav on medium screens and fits phones cleanly.
function getFolderSize() {
  if (typeof window === "undefined") return 1.35;
  if (window.matchMedia("(min-width: 1024px)").matches) return 1.35;
  if (window.matchMedia("(min-width: 640px)").matches) return 1.05;
  return 0.95;
}

function useResponsiveFolderSize() {
  const [size, setSize] = useState(getFolderSize);

  useEffect(() => {
    const smQuery = window.matchMedia("(min-width: 640px)");
    const lgQuery = window.matchMedia("(min-width: 1024px)");
    const update = () => setSize(getFolderSize());
    smQuery.addEventListener("change", update);
    lgQuery.addEventListener("change", update);
    return () => {
      smQuery.removeEventListener("change", update);
      lgQuery.removeEventListener("change", update);
    };
  }, []);

  return size;
}

interface ProjectsSectionProps {
  section: PortfolioSection;
  asStaticSection?: boolean;
}

/**
 * Interactive Projects section built on top of React Bits' `Folder` component.
 * Click the folder to fan out project cards; click any card to zoom in, or drag cards freely.
 */
export function ProjectsSection({ section, asStaticSection = false }: ProjectsSectionProps) {
  const { isNearby } = useSectionSlideState();
  const folderSize = useResponsiveFolderSize();
  const [open, setOpen] = useState(false);
  // Defer mounting Folder until the slide first approaches the viewport so its physics loop
  // and tab label measurements only run once the section is actually visible.
  const [hasEntered, setHasEntered] = useState(isNearby);

  // Adjusting state during render (instead of inside `useEffect`) is React's recommended pattern
  // when reacting to changing context/props, avoiding an extra stale paint frame.
  if (isNearby && !hasEntered) {
    setHasEntered(true);
  }
  if (!isNearby && open) {
    setOpen(false);
  }

  return (
    <SectionFrame section={section} asStaticSection={asStaticSection}>
      <div className="flex flex-col gap-3">
        <SectionFrame.Heading />
        <p className="m-0 max-w-2xl text-sm leading-relaxed text-[#b4bcd0] sm:text-base">
          {PROJECTS_PUNCHLINE}
        </p>
      </div>
      <SectionFrame.Body className="flex max-w-2xl justify-center pt-16 pb-4 sm:pt-24">
        {hasEntered ? (
          <Folder
            items={PROJECT_FOLDER_ITEMS}
            label="projects"
            mode="flap"
            // `matte` renders flat CSS surfaces with zero WebGL canvas/blur overhead.
            variant="matte"
            color="#8b6fe8"
            paperColor="#f4f1fa"
            tabPosition="left"
            layout="spread"
            size={folderSize}
            open={open}
            onOpenChange={setOpen}
            intro={false}
            zoomOnClick
            zoomScale={2.2}
            draggable
            peek
            closeOnOutsideClick
            theme="dark"
          />
        ) : (
          // Reserves the folder's height until the slide approaches the viewport.
          <div aria-hidden="true" className="h-[260px]" />
        )}
      </SectionFrame.Body>
    </SectionFrame>
  );
}
