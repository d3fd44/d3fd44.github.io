import profilePic from "@/assets/me/pic.webp";
import { HERO_PUNCHLINE } from "@/data/resume";

/**
 * Hero intro block revealed inside `ApertureReveal.Caption` once the opening pill expands.
 */
export function Hero() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col-reverse items-center gap-7 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:text-left">
      {/* `min-w-0` lets flex text shrink cleanly without overflowing leftward into `SectionNav`. */}
      <div className="flex min-w-0 max-w-xl flex-col gap-3.5">
        <h2 className="m-0 font-semibold text-3xl leading-[1.08] tracking-[-0.03em] text-[#f4f2ed] text-balance sm:text-4xl lg:text-5xl xl:text-[3.25rem]">
          Hey! I&apos;m Mohammad Momen Defdaa
        </h2>
        <p className="m-0 font-mono text-xs tracking-[0.02em] text-[#b4bcd0] sm:text-sm">
          Developer <span className="mx-1.5 text-white/30">|</span> Systems Engineer{" "}
          <span className="mx-1.5 text-white/30">|</span> Security Enthusiast
        </p>
        <p className="mt-1 mb-0 text-sm leading-relaxed text-[#cfd6e6]/85 sm:text-base">
          {HERO_PUNCHLINE}
        </p>
      </div>

      {/* Portrait framed cleanly with a subtle ring so it sits naturally over the dark aurora. */}
      <div className="relative size-36 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:size-40 lg:size-48">
        <img
          src={profilePic}
          alt="Mohammad Momen Defdaa"
          width={512}
          height={512}
          decoding="async"
          draggable={false}
          className="size-full object-cover object-[50%_20%]"
        />
      </div>
    </div>
  );
}
