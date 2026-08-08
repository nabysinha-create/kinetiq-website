import { Reveal } from "./Reveal";

export const Access = () => (
  <section
    id="access"
    className="relative scroll-mt-24 overflow-hidden py-16 md:py-28"
    style={{
      background:
        "radial-gradient(60% 50% at 50% 55%, rgba(18,59,99,0.24), transparent 75%), #0A0A0C",
    }}
    data-testid="access-section"
  >
    <div className="mx-auto max-w-7xl px-6 lg:px-10">
      <Reveal>
        <div className="metallic-edge mx-auto max-w-4xl">
          <div
            className="kq-glass rounded-[1.2rem] px-8 py-12 text-center md:px-16 md:py-16"
            data-testid="access-panel"
          >
            <p className="kq-kicker mb-8" data-testid="access-label">
              06 — Private Access
            </p>
            <h2
              className="font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
              data-testid="access-headline"
            >
              ACCESS,
              <br />
              NOT A MEMBERSHIP CARD.
            </h2>
            <p className="mt-7 text-base text-[#EDEFF2]/75 md:text-lg" data-testid="access-body">
              Limited access. Intentional coaching.
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#EDEFF2]/45" data-testid="access-support">
              KINETIQ is designed around focused coaching rather than crowded membership volume.
            </p>
            <a
              href="#contact"
              className="kq-btn kq-btn-primary mt-10 px-8 py-4 text-xs uppercase"
              style={{ letterSpacing: "0.18em" }}
              data-testid="access-enquire-btn"
            >
              Enquire About Membership
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
