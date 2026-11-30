import { motion } from 'framer-motion';
import { Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { SECTION_REVEAL } from './MotionPrimitives';
import './Experience.css';

export function Experience() {
  return (
    <section id="experience" className="section">
      <motion.div className="container" {...SECTION_REVEAL}>
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="experience__list">
          {EXPERIENCE_LIST.map((role) => (
            <article key={role.id} className="exp-row">
              <div className="exp-row__meta">
                <span className="exp-row__duration">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{role.duration}</span>
                </span>
                <p className="exp-row__company">
                  <Building2 size={15} aria-hidden="true" />
                  <span>{role.company}</span>
                </p>
                <p className="exp-row__location">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{role.location}</span>
                </p>
              </div>

              <div className="exp-row__body">
                <h3 className="exp-row__position">{role.position}</h3>

                <ul className="exp-row__bullets">
                  {role.responsibilities.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} className="exp-row__check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="exp-row__stack">
                  {role.stack.map((tech) => (
                    <span key={tech} className="exp-row__tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
