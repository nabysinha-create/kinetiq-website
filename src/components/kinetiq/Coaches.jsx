import { Reveal } from "./Reveal";

// ------------------------------------------------------------------
// PLACEHOLDER COACH PROFILES — clearly replaceable demo placeholders.
// No real trainer names, credentials or biographies have been supplied.
// Portraits use supplied campaign imagery in monochrome as temporary
// mood crops only.
// ------------------------------------------------------------------
const COACHES = [
  { img: "/assets/pair-training.jpg", name: "COACH 01", discipline: "Strength & Conditioning" },
  { img: "/assets/dumbbell-row.jpg", name: "COACH 02", discipline: "Boxing / Combat" },
  { img: "/assets/overhead-lift.jpg", name: "COACH 03", discipline: "Performance" },
];

export const Coaches = () => (
  <section
    id="coaches"
    className="scroll-mt-24 py-16 md:py-24"
    style={{ background: "#05070B" }}
    data-testid="coaches-section"
  >
    <div className="mx-auto max-w-7xl px-6 lg:px-10">
      <Reveal>
        <p className="kq-kicker mb-8" data-testid="coaches-label">
          05 — The Coaches
        </p>
        <h2
          className="font-display max-w-3xl text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl"
          data-testid="coaches-headline"
        >
          EXPERTISE OVER EGO.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3" data-testid="coaches-grid">
        {COACHES.map((c, i) => (
          <Reveal key={c.discipline} delay={i * 120}>
            <article className="coach-card group" data-testid={`coach-card-${i + 1}`}>
              <div className="coach-media relative aspect-[3/4] overflow-hidden rounded-xl bg-[#0C1118]">
                <img
                  src={c.img}
                  alt={`KINETIQ coach portrait — ${c.discipline} (placeholder image)`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                  data-testid={`coach-image-${i + 1}`}
                />
              </div>
              <div className="mt-6 border-t border-[#EDEFF2]/8 pt-5">
                {/* PLACEHOLDER label — real coach name to be supplied */}
                <h3 className="font-display text-lg font-semibold tracking-wide" data-testid={`coach-name-${i + 1}`}>
                  {c.name}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#2FA9E0]" data-testid={`coach-discipline-${i + 1}`}>
                  {c.discipline}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
