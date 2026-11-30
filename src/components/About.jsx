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

          <div className="about__rows">
            {ABOUT_CONTENT.highlights.map((item, idx) => (
              <motion.article
                key={item.index}
                className="about-row"
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="about-row__index">{item.index}</span>
                <div className="about-row__body">
                  <h3 className="about-row__title">{item.title}</h3>
                  <p className="about-row__meta">{item.meta}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
