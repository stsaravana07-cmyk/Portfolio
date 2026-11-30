import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Maximize2 } from 'lucide-react';
import { PROJECTS_LIST } from '../data/portfolioData';
import { SECTION_REVEAL } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';
import './Projects.css';

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'personal', label: 'Personal' },
  { id: 'internship', label: 'Internship' },
];

function SpotlightProjectCard({ project, featured, onInspect }) {
  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
      onMouseMove={handleMouseMove}
    >
      <div className="project-card__spotlight" aria-hidden="true" />

      <div className="project-card__inner">
        <div className="project-card__top">
          <div className="project-card__meta">
            <span className="project-card__index">{project.index}</span>
            <span
              className={`project-card__badge ${
                project.typeKey === 'personal'
                  ? 'project-card__badge--personal'
                  : 'project-card__badge--internship'
              }`}
            >
              {project.category}
            </span>
            {project.company && <span className="project-card__company">{project.company}</span>}
          </div>

          <div className="project-card__actions">
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onInspect(project)}
            >
              <Maximize2 size={14} aria-hidden="true" />
              <span>Details</span>
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary btn--sm"
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost btn--sm"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>

        <h3 className="project-card__title">{project.name}</h3>
        <p className="project-card__summary">{project.summary}</p>

        <div className="project-card__flow" aria-label="Architecture flow">
          {project.architectureFlow.map((node, idx) => (
            <span key={node} className="project-card__flow-step">
              <span className="project-card__flow-node">{node}</span>
              {idx < project.architectureFlow.length - 1 && (
                <ArrowRight size={12} className="project-card__flow-arrow" aria-hidden="true" />
              )}
            </span>
          ))}
        </div>

        <div className="project-card__bottom">
          <div className="project-card__stack">
            {project.stack.map((tech) => (
              <span key={tech} className="project-card__tech">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((project) => project.typeKey === filter);

  return (
    <section id="projects" className="section">
      <motion.div className="container" {...SECTION_REVEAL}>
        <div className="projects__top">
          <div className="section-header projects__header">
            <h2 className="section-title">Project Experience</h2>
          </div>

          <div className="projects__filters" role="tablist" aria-label="Filter projects">
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`projects__filter-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setFilter(item.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      className="projects__filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="projects__filter-label">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="projects__grid" role="tabpanel">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <SpotlightProjectCard
                key={project.id}
                project={project}
                featured={project.typeKey === 'personal' && filter === 'all'}
                onInspect={setActiveProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
