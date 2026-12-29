import { MotionConfig } from "framer-motion";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Gallery from "./components/Gallery.jsx";
import Research from "./components/Research.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Interests from "./components/Interests.jsx";
import Contact from "./components/Contact.jsx";
import BackToTop from "./components/BackToTop.jsx";
import SideRails from "./components/SideRails.jsx";
import CursorGlow from "./components/CursorGlow.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CursorGlow />
      <Header />
      <SideRails />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Gallery />
        <Research />
        <Skills />
        <Education />
        <Interests />
        <Contact />
      </main>
      <BackToTop />
    </MotionConfig>
  );
}
