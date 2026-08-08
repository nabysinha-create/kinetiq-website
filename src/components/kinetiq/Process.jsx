import { MoveRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { useInViewOnce } from "./hooks";

const STAGES = [
  { n: "01", title: "ASSESSED", copy: "Understand where you are." },
  { n: "02", title: "PROGRAMMED", copy: "Build around what you need." },
  { n: "03", title: "PROGRESSED", copy: "Adapt as performance evolves." },
];

export const Process = () => {
  const [ref, inView] = useInViewOnce(0.35);

  return (
    <section
      id="process"
      className="scroll-mt-24 py-16 md:py-24"
      style={{ background: "linear-gradient(180deg, #0A0A0C 0%, #0C1118 100%)" }}
      data-testid="process-section"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="kq-kicker mb-8" data-testid="process-label">
            04 — The Method
          </p>
          <h2
            className="font-display max-w-3xl text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl"
            data-testid="process-headline"
          >
            ASSESSED. PROGRAMMED.
            <br />
            PROGRESSED.
          </h2>
        </Reveal>

        {/* progress observer wraps both layouts — desktop track is display:none on mobile */}
        <div ref={ref} className={inView ? "is-inview" : ""}>
        {/* desktop: horizontal progression with line draw */}
        <div
          className="relative mt-14 hidden md:block"
          data-testid="process-track"
        >
          <div className="absolute left-0 right-0 top-7 h-px bg-[#EDEFF2]/8" aria-hidden="true" />
          <div
            className="process-line-h absolute left-0 right-0 top-7 h-px"
            style={{
              background: "linear-gradient(90deg, #2FA9E0, rgba(47,169,224,0.25))",
              boxShadow: "0 0 12px rgba(47,169,224,0.35)",
            }}
            aria-hidden="true"
          />
          <div className="grid grid-cols-3 gap-10">
            {STAGES.map((s, i) => (
              <div key={s.n} className="process-stage relative pt-20" data-testid={`process-stage-${s.n}`}>
                <span
                  className="absolute left-0 top-[22px] h-2.5 w-2.5 rounded-full"
                  style={{
                    background: i === 0 ? "#2FA9E0" : "#0C1118",
                    border: "1px solid rgba(47,169,224,0.7)",
                  }}
                  aria-hidden="true"
                />
                {i < STAGES.length - 1 && (
                  <MoveRight
                    size={20}
                    className="absolute -right-5 top-[18px] text-[#2FA9E0]/60"
                    aria-hidden="true"
                  />
                )}
                <span className="text-xs font-medium tracking-[0.3em] text-[#2FA9E0]">{s.n}</span>
                <h3 className="font-display mt-3 text-xl font-semibold tracking-wide">{s.title}</h3>
                <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-[#EDEFF2]/55">{s.copy}</p>
              </div>
            ))}
          </div>
        </div>

        {/* mobile: vertical progression */}
        <div className="relative mt-12 md:hidden" data-testid="process-track-mobile">
          <div className="absolute bottom-2 left-[5px] top-2 w-px bg-[#EDEFF2]/8" aria-hidden="true" />
          <div
            className="process-line-v absolute bottom-2 left-[5px] top-2 w-px"
            style={{ background: "linear-gradient(180deg, #2FA9E0, rgba(47,169,224,0.25))" }}
            aria-hidden="true"
          />
          <div className="flex flex-col gap-12">
            {STAGES.map((s, i) => (
              <div key={s.n} className="process-stage relative pl-10" data-testid={`process-stage-mobile-${s.n}`}>
                <span
                  className="absolute left-0 top-1 h-2.5 w-2.5 rounded-full"
                  style={{
                    background: i === 0 ? "#2FA9E0" : "#0C1118",
                    border: "1px solid rgba(47,169,224,0.7)",
                  }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium tracking-[0.3em] text-[#2FA9E0]">{s.n}</span>
                <h3 className="font-display mt-2 text-lg font-semibold tracking-wide">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#EDEFF2]/55">{s.copy}</p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
