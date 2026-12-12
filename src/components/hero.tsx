import profilePic from "@/assets/me/pic.webp";

/**
 * Hero slide content rendered inside the first slot of the pinned SectionDeck.
 */
export function Hero() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col-reverse items-center gap-8 text-center md:flex-row md:items-center md:justify-between md:gap-12 md:text-left">
      {/* Text column: full name in Geist + punchline in JetBrains Mono. */}
      <div className="flex flex-col gap-4">
        <h2 className="m-0 font-semibold text-4xl leading-[1.06] tracking-[-0.03em] text-[#f4f2ed] text-balance sm:text-5xl md:text-6xl">
          Mohammad Momen Defdaa
        </h2>
        <p className="m-0 font-mono text-sm tracking-[0.02em] text-[#b4bcd0] sm:text-base">
          Systems Engineer <span className="mx-1.5 text-white/30">|</span> Security Enthusiast
        </p>
      </div>

      {/* Portrait framed cleanly with a subtle ring so it sits naturally over the dark aurora. */}
      <div className="relative size-44 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:size-52 md:size-60">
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
