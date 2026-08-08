import "@/App.css";
import { useEffect } from "react";
import Lenis from "lenis";
import { Nav } from "@/components/kinetiq/Nav";
import { Marquee } from "@/components/kinetiq/Marquee";
import { Hero } from "@/components/kinetiq/Hero";
import { Philosophy } from "@/components/kinetiq/Philosophy";
import { Disciplines } from "@/components/kinetiq/Disciplines";
import { Studio } from "@/components/kinetiq/Studio";
import { Process } from "@/components/kinetiq/Process";
import { Coaches } from "@/components/kinetiq/Coaches";
import { Access } from "@/components/kinetiq/Access";
import { Consultation } from "@/components/kinetiq/Consultation";
import { Footer } from "@/components/kinetiq/Footer";
import { MobileBar } from "@/components/kinetiq/MobileBar";

function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ lerp: 0.09 });
    let raf = 0;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -72 });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="App" style={{ background: "#05070B" }}>
      <div className="kq-grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Philosophy />
        <Disciplines />
        <Studio />
        <Process />
        <Coaches />
        <Marquee />
        <Access />
        <Consultation />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}

export default App;
