import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_CATEGORIES, SKILLS_LIST } from '../data/portfolioData';
import { SECTION_REVEAL } from './MotionPrimitives';
import { TechIcon } from './TechIcons';
import './Skills.css';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS_LIST
      : SKILLS_LIST.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section">
      <motion.div className="container" {...SECTION_REVEAL}>
        <div className="skills__top">
          <div className="section-header skills__header">
            <h2 className="section-title">Technical Skills</h2>
          </div>

          <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`skills__filter-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {active && (
                    <motion.span
                      layoutId="skillCategoryPill"
                      className="skills__filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="skills__filter-label">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="skills__grid" role="tabpanel">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.article
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="skill-tile"
              >
                <span className="skill-tile__icon">
                  <TechIcon iconKey={skill.iconKey} size={20} />
                </span>
                <div className="skill-tile__info">
                  <h3 className="skill-tile__name">{skill.name}</h3>
                  <span className="skill-tile__cat">{skill.category}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
