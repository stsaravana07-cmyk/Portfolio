import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { SECTION_REVEAL } from './MotionPrimitives';
import './About.css';

export function About() {
  return (
    <section id="about" className="section">
      <motion.div className="container" {...SECTION_REVEAL}>
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about__layout">
          <div className="about__narrative">
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
