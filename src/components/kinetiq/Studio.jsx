import { useEffect, useRef } from "react";
import { Reveal } from "./Reveal";
import { useReducedMotion } from "./hooks";

export const Studio = () => {
  const reduced = useReducedMotion();
  const imgRef = useRef(null);
  const secRef = useRef(null);

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover)").matches) return;
    const img = imgRef.current;
    const sec = secRef.current;
    let raf = 0;
    const update = () => {
      const r = sec.getBoundingClientRect();
      const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.transform = `translateY(${(-p * 42).toFixed(1)}px) scale(1.1)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
      id="studio"
      ref={secRef}
      className="relative scroll-mt-24 overflow-hidden py-16 md:py-24"
      style={{ background: "#05070B" }}
      data-testid="studio-section"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative">
          {/* cinematic visual — supplied training imagery */}
          <div className="relative ml-auto aspect-[4/5] w-full overflow-hidden rounded-2xl sm:aspect-[16/10] md:w-[72%] md:aspect-[16/10]">
            <img
              ref={imgRef}
              src="/assets/overhead-lift.jpg"
              alt="Athlete performing a heavy overhead lift inside the KINETIQ studio"
              loading="lazy"
              className="h-full w-full object-cover object-center will-change-transform"
              style={{ transform: "scale(1.1)" }}
              data-testid="studio-image"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(5,7,11,0.55) 0%, transparent 45%), linear-gradient(0deg, rgba(5,7,11,0.5), transparent 45%)",
              }}
              aria-hidden="true"
            />
          </div>

          {/* overlapping dark-glass text panel */}
          <div className="relative z-10 -mt-24 px-1 md:absolute md:left-0 md:top-1/2 md:mt-0 md:w-[46%] md:-translate-y-1/2 md:px-0">
            <Reveal>
            <div className="kq-glass rounded-2xl p-9 md:p-12" data-testid="studio-panel">
              <p className="kq-kicker mb-7" data-testid="studio-label">
                03 — The Studio
              </p>
              <h2
                className="font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl"
                data-testid="studio-headline"
              >
                BUILT FOR FOCUS.
                <br />
                NOT CROWDS.
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-[#EDEFF2]/60 md:text-base" data-testid="studio-body">
                A training environment designed around one client at a time.
              </p>
            </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
