import { SectionFrame } from "@/components/section-frame";
import { EXPERIENCE, EXPERIENCE_PUNCHLINE } from "@/data/resume";
import type { PortfolioSection } from "@/data/sections";

interface ExperienceSectionProps {
  section: PortfolioSection;
  asStaticSection?: boolean;
}

/**
 * Minimal work history list ordered most-recent first.
 */
export function ExperienceSection({ section, asStaticSection = false }: ExperienceSectionProps) {
  return (
    <SectionFrame section={section} asStaticSection={asStaticSection}>
      <div className="flex flex-col gap-3">
        <SectionFrame.Heading />
        <p className="m-0 max-w-2xl text-sm leading-relaxed text-[#b4bcd0] sm:text-base">
          {EXPERIENCE_PUNCHLINE}
        </p>
      </div>
      <SectionFrame.Body>
        <ol className="m-0 flex max-w-2xl list-none flex-col divide-y divide-white/10 p-0">
          {EXPERIENCE.map((item) => (
            <li key={item.id} className="flex flex-col gap-2 py-6 first:pt-0 last:pb-0">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                <h3 className="m-0 font-medium text-xl tracking-[-0.02em] text-[#f4f2ed] sm:text-2xl">
                  {item.company}
                </h3>
                <span className="font-mono text-xs text-[#8e9ab5] sm:text-sm">{item.period}</span>
              </div>

              <p className="m-0 font-mono text-xs text-[#34d399]/80 sm:text-sm">
                {item.role}
                <span className="mx-1.5 text-white/25">·</span>
                <span className="text-[#8e9ab5]">{item.location}</span>
              </p>

              <p className="mt-1 mb-0 text-sm leading-relaxed text-[#cfd6e6] sm:text-base">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </SectionFrame.Body>
    </SectionFrame>
  );
}
