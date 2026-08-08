import { Reveal } from "./Reveal";

const DISCIPLINES = [
  { n: "01", title: "STRENGTH", copy: "Build force, control and resilient movement.", img: "/assets/discipline-strength.jpg" },
  { n: "02", title: "CONDITIONING", copy: "Train the engine behind sustained performance.", img: "/assets/discipline-conditioning.jpg" },
  { n: "03", title: "BOXING", copy: "Precision, movement, discipline and controlled intensity.", img: "/assets/discipline-boxing.jpg" },
  { n: "04", title: "PHYSIQUE", copy: "Intentional training built around composition and form.", img: "/assets/pair-training.jpg" },
];

const canTilt = () =>
  window.matchMedia("(hover: hover)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const onCardMove = (e) => {
  if (!canTilt()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
  el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 2.5).toFixed(2)}deg) rotateY(${((x - 0.5) * 2.5).toFixed(2)}deg)`;
};

const onCardLeave = (e) => {
  e.currentTarget.style.transform = "";
};

export const Disciplines = () => (
  <section
    id="coaching"
    className="relative scroll-mt-24 py-16 md:py-24"
    style={{
      background:
        "radial-gradient(70% 55% at 85% 0%, rgba(18,59,99,0.22), transparent 70%), #0A0A0C",
    }}
    data-testid="disciplines-section"
  >
    <div className="mx-auto max-w-7xl px-6 lg:px-10">
      <Reveal>
        <p className="kq-kicker mb-8" data-testid="disciplines-label">
          02 — How We Train
        </p>
        <h2
          className="font-display max-w-3xl text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl"
          data-testid="disciplines-headline"
        >
          FOUR DISCIPLINES.
          <br />
          ONE STANDARD.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-testid="disciplines-grid">
        {DISCIPLINES.map((d, i) => (
          <Reveal key={d.n} delay={i * 110}>
            <article
              className="disc-card kq-glass flex flex-col overflow-hidden rounded-2xl"
              onMouseMove={onCardMove}
              onMouseLeave={onCardLeave}
              data-testid={`discipline-card-${d.n}`}
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src={d.img}
                  alt={`${d.title.charAt(0)}${d.title.slice(1).toLowerCase()} training at KINETIQ`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                  style={{ filter: "saturate(0.72) brightness(0.8) contrast(1.05)" }}
                  data-testid={`discipline-image-${d.n}`}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(12,17,24,0.08) 30%, rgba(12,17,24,0.92))" }}
                  aria-hidden="true"
                />
                <span
                  className="font-display absolute bottom-3 left-6 text-5xl font-semibold leading-none"
                  style={{ color: "rgba(237,239,242,0.22)" }}
                  aria-hidden="true"
                >
                  {d.n}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-end p-7">
                <span className="disc-line mb-5 block" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold tracking-wide" data-testid={`discipline-title-${d.n}`}>
                  {d.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EDEFF2]/55">{d.copy}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
