import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <motion.div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="modal-panel"
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="modal-panel__head">
          <div className="modal-panel__badges">
            <span className="modal-panel__index">PROJECT {project.index}</span>
            <span className="modal-panel__category">{project.category}</span>
            {project.company && <span className="modal-panel__company">{project.company}</span>}
          </div>

          <button
            type="button"
            className="modal-panel__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <h3 id="project-modal-title" className="modal-panel__title">
          {project.name}
        </h3>
        <p className="modal-panel__desc">{project.summary}</p>

        <div className="modal-panel__section">
          <h4 className="modal-panel__subtitle">Architecture Flow</h4>
          <div className="modal-panel__flow">
            {project.architectureFlow.map((node, idx) => (
              <span key={node} className="modal-panel__flow-step">
                <span>{node}</span>
                {idx < project.architectureFlow.length - 1 && (
                  <ArrowRight size={12} className="modal-panel__flow-arrow" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-panel__section">
          <h4 className="modal-panel__subtitle">Implemented Features</h4>
          <ul className="modal-panel__features">
            {project.features.map((item, idx) => (
              <li key={idx}>
                <CheckCircle2 size={15} className="modal-panel__check" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-panel__section">
          <h4 className="modal-panel__subtitle">Technologies</h4>
          <div className="modal-panel__stack">
            {project.stack.map((tech) => (
              <span key={tech} className="modal-panel__tech">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-panel__footer">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
            >
              <Github size={16} aria-hidden="true" />
              <span>View GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--secondary"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}

          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
