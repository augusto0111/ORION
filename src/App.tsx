import { GridCanvas } from "./components/GridCanvas";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { UseCases } from "./components/UseCases";
import { PlatformDemo } from "./components/PlatformDemo";
import { Marquee } from "./components/Marquee";
import { Features } from "./components/Features";
import { Intelligence } from "./components/Intelligence";
import { Hardware } from "./components/Hardware";
import { Vertical } from "./components/Vertical";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <GridCanvas />
      <div className="app-vignette" aria-hidden />
      <Navbar />
      <main>
        <Hero />
        <UseCases />
        <PlatformDemo />
        <Marquee />
        <Features />
        <Intelligence />
        <Hardware />
        <Vertical />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
