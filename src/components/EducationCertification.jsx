import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';
import { SECTION_REVEAL } from './MotionPrimitives';
import './EducationCertification.css';

export function EducationCertification() {
  return (
    <section id="education" className="section">
      <motion.div className="container" {...SECTION_REVEAL}>
        <div className="section-header">
          <h2 className="section-title">Education</h2>
        </div>

        <div className="credentials__grid credentials__grid--single">
          <div className="credentials__col">
            <div className="edu-timeline">
              {EDUCATION_LIST.map((item, idx) => (
                <article key={item.id} className="edu-item">
                  <div className="edu-item__rail" aria-hidden="true">
                    <span className="edu-item__dot" />
                    {idx < EDUCATION_LIST.length - 1 && <span className="edu-item__line" />}
                  </div>

                  <div className="edu-item__card">
                    <span className="edu-item__year">{item.year}</span>
                    <h4 className="edu-item__degree">{item.degree}</h4>
                    <p className="edu-item__institution">{item.institution}</p>
                    <p className="edu-item__location">
                      <MapPin size={13} aria-hidden="true" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
