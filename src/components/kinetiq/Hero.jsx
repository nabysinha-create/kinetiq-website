import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useHeroVideo, useReducedMotion } from "./hooks";
import { WHATSAPP_URL } from "./links";

const HEADLINE_LINES = ["TRAIN LIKE", "IT’S THE ONLY THING", "THAT MATTERS."];
const EASE = [0.22, 1, 0.36, 1];

export const Hero = () => {
  const reduced = useReducedMotion();
  const videoOn = useHeroVideo(reduced);
  const videoRef = useRef(null);
  const secRef = useRef(null);
  const [soundOn, setSoundOn] = useState(false);

  // subtle editorial parallax: hero copy drifts + fades as the film scrolls away
  const { scrollYProgress } = useScroll({ target: secRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) v.play().catch(() => {});
    setSoundOn(!v.muted);
  };

  const rise = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <section
      id="top"
      ref={secRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Poster frame renders instantly; the full 23s cinematic video layers over it on desktop */}
      <img
        src="/assets/hero-poster.jpg"
        alt="Athlete training at the KINETIQ private performance studio"
        className="hero-media absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
        data-testid="hero-poster"
      />
      {videoOn && (
        <video
          ref={videoRef}
          className="hero-media absolute inset-0 h-full w-full object-cover object-center"
          poster="/assets/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          data-testid="hero-video"
        >
          {/* Primary: full 23s supplied cinematic video. WebM: identical
              sequence re-encoded only for browsers without H.264 support. */}
          <source src="/assets/kinetiq-hero.mp4" type="video/mp4" />
          <source src="/assets/kinetiq-hero.webm" type="video/webm" />
        </video>
      )}

      {/* restrained cinematic overlay for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,11,0.62) 0%, rgba(5,7,11,0.3) 42%, rgba(5,7,11,0.94) 100%), radial-gradient(90% 70% at 18% 62%, rgba(5,7,11,0.66), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-36 lg:px-10"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.p className="kq-kicker mb-7" data-testid="hero-kicker" {...rise(0.15)}>
          Power. Precision. Motion.
        </motion.p>

        {/* signature on-load moment: masked line-by-line reveal */}
        <h1
          className="font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl"
          data-testid="hero-headline"
        >
          {HEADLINE_LINES.map((line, i) => (
            <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.05, ease: EASE, delay: 0.28 + i * 0.14 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-7 max-w-md text-base text-[#EDEFF2]/70 md:text-lg"
          data-testid="hero-subheadline"
          {...rise(0.9)}
        >
          Private performance coaching for people who expect more.
        </motion.p>
        <motion.p
          className="mt-4 max-w-full text-[10px] font-medium uppercase tracking-[0.18em] text-[#EDEFF2]/45 sm:text-[11px] sm:tracking-[0.3em]"
          data-testid="hero-descriptor"
          {...rise(1.02)}
        >
          Private Coaching&nbsp;&nbsp;·&nbsp;&nbsp;Strength&nbsp;&nbsp;·&nbsp;&nbsp;Boxing&nbsp;&nbsp;·&nbsp;&nbsp;Conditioning
        </motion.p>

        <motion.div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center" {...rise(1.15)}>
          <a
            href="#contact"
            className="kq-btn kq-btn-primary px-8 py-4 text-xs uppercase"
            style={{ letterSpacing: "0.18em" }}
            data-testid="hero-book-consultation-btn"
          >
            Book a Private Consultation
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="kq-btn kq-btn-ghost px-8 py-4 text-xs uppercase"
            style={{ letterSpacing: "0.18em" }}
            data-testid="hero-whatsapp-btn"
          >
            Message on WhatsApp
          </a>
        </motion.div>
      </motion.div>

      {/* minimal scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        aria-hidden="true"
        data-testid="hero-scroll-indicator"
        {...rise(1.55)}
      >
        <span className="text-[10px] uppercase tracking-[0.32em] text-[#EDEFF2]/40">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-[#EDEFF2]/15">
          <span className="scroll-dot absolute left-0 top-0 h-3 w-px bg-[#2FA9E0]" />
        </span>
      </motion.div>

      {/* on-demand sound for the cinematic film (desktop video only) */}
      {videoOn && (
        <motion.button
          onClick={toggleSound}
          className="kq-glass absolute bottom-8 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full text-[#EDEFF2]/70 transition-colors hover:text-[#EDEFF2] lg:right-10"
          aria-label={soundOn ? "Mute hero film sound" : "Unmute hero film sound"}
          aria-pressed={soundOn}
          data-testid="hero-sound-toggle"
          {...rise(1.7)}
        >
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </motion.button>
      )}
    </section>
  );
};
