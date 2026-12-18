import { useInView } from "motion/react";
import {
  createContext,
  type CSSProperties,
  use,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import Folder, { type FolderEntry } from "@/components/react-bits/components/folder";
import { SectionFrame } from "@/components/section-frame";
import { PROJECTS, PROJECTS_PUNCHLINE, type ProjectItem } from "@/data/resume";
import type { PortfolioSection } from "@/data/sections";
import { cn } from "@/lib/utils";

interface ProjectFolderContextValue {
  /** Index of the currently clicked/focused card in `Folder`, or `-1` when none is focused. */
  focusedIndex: number;
  /** Mirrors whether the Projects section is currently on screen so offscreen videos stay paused. */
  isSectionVisible: boolean;
}

// Shares `Folder`'s focused card state without prop drilling and lets `PROJECT_FOLDER_ITEMS`
// stay a stable module-level array so `Folder` doesn't rebuild its items on every render.
const ProjectFolderContext = createContext<ProjectFolderContextValue>({
  focusedIndex: -1,
  isSectionVisible: false,
});

// Sizing tokens scaled off Folder's `--folder-scale` CSS variable so cards stay
// proportional across mobile/desktop sizes and when zoomed on click.
const CARD_PADDING: CSSProperties = {
  padding: "calc(10px * var(--folder-scale))",
  gap: "calc(4px * var(--folder-scale))",
};

const CARD_VIDEO_PADDING: CSSProperties = {
  padding: "calc(10px * var(--folder-scale))",
  gap: "calc(3px * var(--folder-scale))",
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

const CARD_VIDEO_SUMMARY_STYLE: CSSProperties = {
  fontSize: "calc(6.4px * var(--folder-scale))",
  lineHeight: 1.32,
};

const CARD_VIDEO_FRAME_STYLE: CSSProperties = {
  borderRadius: "calc(4px * var(--folder-scale))",
  boxShadow: "inset 0 0 0 calc(0.6px * var(--folder-scale)) rgba(22, 18, 36, 0.14)",
};

const CARD_STACK_STYLE: CSSProperties = {
  fontSize: "calc(5.8px * var(--folder-scale))",
  paddingTop: "calc(5px * var(--folder-scale))",
  borderTopWidth: "calc(0.6px * var(--folder-scale))",
  columnGap: "calc(6px * var(--folder-scale))",
  rowGap: "calc(2px * var(--folder-scale))",
  lineHeight: 1.3,
};

// Strips `https://` so repo links stay compact on a single line inside the card footer.
function formatProjectHref(href: string) {
  return href.replace(/^https?:\/\//, "");
}

interface ProjectCardVideoProps {
  src: string;
  label: string;
  isPlaying: boolean;
}

/**
 * Preview clip embedded inside a folder card: stays paused while unfocused,
 * and plays in a continuous loop while its card is clicked/focused.
 */
function ProjectCardVideo({ src, label, isPlaying }: ProjectCardVideoProps) {
  // `useRef` gives direct access to the `<video>` DOM element for imperative `.play()`/`.pause()`.
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      // `play()` returns a Promise that rejects if interrupted by an immediate `pause()`.
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying]);

  return (
    // `min-h-0 flex-1` lets the clip fill remaining height without pushing the footer off the card;
    // `#0f0f1b` matches the video's own dark canvas so `object-contain` blends with zero letterboxing.
    <div
      className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden bg-[#0f0f1b]"
      style={CARD_VIDEO_FRAME_STYLE}
    >
      <video
        ref={videoRef}
        // `#t=0.001` nudges browsers to decode and paint the initial frame while paused under `preload="metadata"`.
        src={`${src}#t=0.001`}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        className="pointer-events-none block h-full w-full object-contain"
      />
    </div>
  );
}

/**
 * Custom document page rendered inside React Bits' `Folder` card slot.
 * Because `Folder` applies a 3D zoom transform on click, every dimension scales off `--folder-scale`.
 */
function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  // React 19's `use()` reads context directly inside render without a `useContext` wrapper.
  const { focusedIndex, isSectionVisible } = use(ProjectFolderContext);
  const isFocused = focusedIndex === index;
  const hasVideo = Boolean(project.video);

  return (
    <article
      className="box-border flex h-full flex-col text-left text-[#161224]"
      style={hasVideo ? CARD_VIDEO_PADDING : CARD_PADDING}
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

      <p
        className="mb-0 text-[#2e2940]"
        style={hasVideo ? CARD_VIDEO_SUMMARY_STYLE : CARD_SUMMARY_STYLE}
      >
        {project.summary}
      </p>

      {project.video && (
        <ProjectCardVideo
          src={project.video.src}
          label={project.video.label}
          isPlaying={isFocused && isSectionVisible}
        />
      )}

      {(project.stack.length > 0 || project.href) && (
        <div
          className="mt-auto flex flex-wrap items-center border-solid border-0 border-[#161224]/12 font-mono text-[#5c517a]"
          style={CARD_STACK_STYLE}
        >
          {project.stack.map((tech) => (
            <span key={tech} className="whitespace-nowrap">
              {tech}
            </span>
          ))}
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isFocused ? 0 : -1}
              className={cn(
                "whitespace-nowrap text-[#5d4c8e] no-underline transition-colors duration-150",
                project.stack.length > 0 && "ml-auto",
                // Keep the link non-interactive until the card is clicked/focused so clicks
                // on small fanned-out cards always zoom in cleanly.
                isFocused
                  ? "pointer-events-auto cursor-pointer hover:text-[#352668] hover:underline"
                  : "pointer-events-none",
              )}
            >
              {formatProjectHref(project.href)} ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

// Hoisted outside the component so `items` keeps a stable reference across re-renders
// (prevents Folder from needlessly rebuilding its internal item entries).
const PROJECT_FOLDER_ITEMS: FolderEntry[] = PROJECTS.map((project, index) => ({
  content: <ProjectCard key={project.id} project={project} index={index} />,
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
}

/**
 * Interactive Projects section built on top of React Bits' `Folder` component.
 * Click the folder to fan out project cards; click any card to zoom in, or drag cards freely.
 */
export function ProjectsSection({ section }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  // Pre-mount `Folder` slightly before it scrolls into view so physics and video metadata stay lazy.
  const isNearby = useInView(sectionRef, { margin: "300px 0px 300px 0px" });
  // Tracks actual viewport visibility so focused videos pause immediately when scrolled offscreen.
  const isInView = useInView(sectionRef);
  const folderSize = useResponsiveFolderSize();
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  // Defer mounting Folder until the section first approaches the viewport so its physics loop
  // and tab label measurements only run once needed.
  const [hasEntered, setHasEntered] = useState(false);

  // Adjusting state during render (instead of inside `useEffect`) is React's recommended pattern
  // when reacting to changing observer values, avoiding an extra stale paint frame.
  if (isNearby && !hasEntered) {
    setHasEntered(true);
  }
  if (!isNearby && open) {
    setOpen(false);
  }

  // Memoize context value so cards only re-render when focus or section visibility changes.
  const folderContext = useMemo(
    () => ({ focusedIndex, isSectionVisible: isInView }),
    [focusedIndex, isInView],
  );

  return (
    <SectionFrame ref={sectionRef} section={section}>
      <div className="flex flex-col gap-3">
        <SectionFrame.Heading />
        <p className="m-0 max-w-2xl text-sm leading-relaxed text-[#b4bcd0] sm:text-base">
          {PROJECTS_PUNCHLINE}
        </p>
      </div>
      <SectionFrame.Body className="flex max-w-2xl justify-center pt-16 pb-10 sm:pt-24 sm:pb-14">
        {hasEntered ? (
          <ProjectFolderContext value={folderContext}>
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
              onFocusChange={setFocusedIndex}
              intro={false}
              zoomOnClick
              zoomScale={2.2}
              draggable
              peek
              closeOnOutsideClick
              theme="dark"
            />
          </ProjectFolderContext>
        ) : (
          // Reserves the folder's height until the slide approaches the viewport.
          <div aria-hidden="true" className="h-[260px]" />
        )}
      </SectionFrame.Body>
    </SectionFrame>
  );
}
