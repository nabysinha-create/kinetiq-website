import "@/App.css";
import { Nav } from "@/components/kinetiq/Nav";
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
        <Access />
        <Consultation />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}

export default App;
