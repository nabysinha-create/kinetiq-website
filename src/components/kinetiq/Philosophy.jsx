import { Reveal } from "./Reveal";

export const Philosophy = () => (
  <section
    id="philosophy"
    className="relative scroll-mt-24 overflow-hidden py-16 md:py-28"
    style={{ background: "linear-gradient(180deg, #05070B 0%, #070A0F 100%)" }}
    data-testid="philosophy-section"
  >
    {/* oversized typographic motif at extremely low opacity */}
    <span
      aria-hidden="true"
      className="font-display pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none text-[26rem] font-bold leading-none"
      style={{ color: "rgba(237,239,242,0.025)" }}
    >
      K
    </span>

    <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
      <Reveal>
        <p className="kq-kicker mb-8" data-testid="philosophy-label">
          01 — The KINETIQ Philosophy
        </p>
      </Reveal>
      <Reveal delay={120}>
        <h2
          className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          data-testid="philosophy-headline"
        >
          THIS ISN&rsquo;T
          <br />A GYM.
        </h2>
      </Reveal>
      <Reveal delay={240}>
        <p className="mt-9 max-w-xl text-base text-[#EDEFF2]/75 md:text-lg" data-testid="philosophy-statement">
          It&rsquo;s where performance is engineered, not guessed at.
        </p>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-[#EDEFF2]/45" data-testid="philosophy-support">
          No crowded floors. No generic routines. Just focused training built around the individual.
        </p>
      </Reveal>
    </div>
  </section>
);
