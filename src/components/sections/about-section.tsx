import { SectionFrame } from "@/components/section-frame";
import { ABOUT, EDUCATION } from "@/data/resume";
import type { PortfolioSection } from "@/data/sections";

interface AboutSectionProps {
  section: PortfolioSection;
  asStaticSection?: boolean;
}

/**
 * Two-column Overview section pairing the editorial About bio on the left
 * with Education on the right, separated by a subtle hairline divider.
 */
export function AboutSection({ section, asStaticSection = false }: AboutSectionProps) {
  return (
    <SectionFrame
      section={section}
      asStaticSection={asStaticSection}
      className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10"
    >
      {/* Left column: primary About heading (inherits `<SectionFrame>`'s `headingId` for a11y). */}
      <div className="flex flex-col gap-5 sm:gap-6">
        <SectionFrame.Heading>About</SectionFrame.Heading>
        <p className="m-0 text-base leading-relaxed text-[#cfd6e6] sm:text-lg sm:leading-relaxed">
          {ABOUT.summary}
        </p>
      </div>

      {/* Right column: Education with a horizontal divider on narrow screens, vertical on desktop. */}
      <div className="flex flex-col gap-5 border-t border-white/10 pt-8 sm:gap-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
        <SectionFrame.Heading id="education-heading">Education</SectionFrame.Heading>
        <div className="flex flex-col gap-4">
          <p className="m-0 text-base leading-relaxed text-[#cfd6e6] sm:text-lg sm:leading-relaxed">
            {EDUCATION.summary}
          </p>
          <p className="m-0 font-mono text-xs text-[#8e9ab5] sm:text-sm">
            <span className="text-[#e6f4f1]">{EDUCATION.graduated}</span>
            <span className="mx-1.5 text-white/25">·</span>
            {EDUCATION.location}
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
