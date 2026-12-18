import { Clipboard } from "@ark-ui/react/clipboard";

import { SectionFrame } from "@/components/section-frame";
import { CONTACT_ITEMS } from "@/data/resume";
import type { PortfolioSection } from "@/data/sections";
import { cn } from "@/lib/utils";

interface ContactSectionProps {
  section: PortfolioSection;
}

/**
 * Minimal contact list with one-click copy built on top of Ark UI's headless `Clipboard`.
 */
export function ContactSection({ section }: ContactSectionProps) {
  return (
    // Extra bottom clearance keeps the final section centered and breathing comfortably at scroll end.
    <SectionFrame section={section} sectionClassName="min-h-[85svh] pb-40 sm:pb-56">
      <SectionFrame.Heading />
      <SectionFrame.Body>
        <ul className="m-0 flex max-w-2xl list-none flex-col divide-y divide-white/10 p-0">
          {CONTACT_ITEMS.map((item) => (
            <li
              key={item.id}
              className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-6"
            >
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="w-24 shrink-0 font-medium text-sm text-[#8e9ab5]">
                  {item.label}
                </span>

                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={cn(
                    "font-mono text-sm text-[#f4f2ed] no-underline sm:text-base",
                    "transition-colors duration-200 hover:text-[#d97ba8]",
                    "focus-visible:rounded-xs focus-visible:outline-1 focus-visible:outline-[#d97ba8]/70 focus-visible:outline-offset-4",
                  )}
                >
                  {item.display}
                </a>
              </div>

              {item.copyValue ? (
                <Clipboard.Root value={item.copyValue} timeout={1800}>
                  <Clipboard.Trigger
                    aria-label={`Copy ${item.label.toLowerCase()}`}
                    className={cn(
                      "w-fit cursor-pointer rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1",
                      "font-mono text-xs text-[#b4bcd0] transition-colors duration-200",
                      "hover:border-[#d97ba8]/45 hover:text-[#f5edf2]",
                      "data-copied:border-[#d97ba8]/60 data-copied:text-[#d97ba8]",
                      "focus-visible:outline-1 focus-visible:outline-[#d97ba8]/70 focus-visible:outline-offset-2",
                    )}
                  >
                    <Clipboard.Indicator copied="copied">copy</Clipboard.Indicator>
                  </Clipboard.Trigger>
                </Clipboard.Root>
              ) : (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.label}`}
                  className="w-fit font-mono text-xs text-white/40 no-underline transition-colors duration-200 hover:text-[#d97ba8]"
                >
                  open ↗
                </a>
              )}
            </li>
          ))}
        </ul>
      </SectionFrame.Body>
    </SectionFrame>
  );
}
