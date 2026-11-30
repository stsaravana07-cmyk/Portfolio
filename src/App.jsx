import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { EducationCertification } from './components/EducationCertification';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { CursorSpotlight, ScrollProgress } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />
      <CursorSpotlight />

      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-noise" />
        <div className="ambient-orb ambient-orb--blue" />
        <div className="ambient-orb ambient-orb--violet" />
      </div>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <EducationCertification />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}

export default App;
