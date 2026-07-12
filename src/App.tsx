import { useEffect } from "react";
import Ambient from "./components/Ambient";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Certifications from "./components/Certifications";
import Direction from "./components/Direction";
import Freelance from "./components/Freelance";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { syncAccentFromDOM } from "./lib/theme";
import {
  initReveal,
  initTilt,
  initMagnetic,
  initCounters,
  initConfFill,
  initPipeline,
} from "./lib/effects";

export default function App() {
  useEffect(() => {
    syncAccentFromDOM();
    const cleanups = [
      initReveal(),
      initTilt(),
      initMagnetic(),
      initCounters(),
      initConfFill(),
      initPipeline(),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <Ambient />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Certifications />
        <Direction />
        <Freelance />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
