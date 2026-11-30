import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { CERTIFICATES_LIST } from '../data/portfolioData';
import { SECTION_REVEAL } from './MotionPrimitives';
import './Certificates.css';

export function Certificates() {
  const [activeCert, setActiveCert] = useState(null);

  const openCert = (cert) => {
    setActiveCert(cert);
  };

  const closeCert = () => {
    setActiveCert(null);
  };

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCert();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeCert]);

  return (
    <section id="certificates" className="section certificates-section">
      <motion.div className="container" {...SECTION_REVEAL}>
        <div className="section-header">
          <h2 className="section-title">Professional Certifications</h2>
          <p className="certificates__subtitle">
            Industry recognized credentials verifying full stack engineering, cloud architecture, and database expertise.
          </p>
        </div>

        <div className="certificates__grid">
          {CERTIFICATES_LIST.map((cert, idx) => (
            <motion.article
              key={cert.id}
              className={`cert-card ${cert.achievement ? 'cert-card--featured' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Top row with issuer and category badge */}
              <div className="cert-card__top">
                <span className="cert-card__category">{cert.category}</span>
                <span className="cert-card__date">
                  <Calendar size={13} aria-hidden="true" />
                  <span>{cert.issueDate}</span>
                </span>
              </div>

              {/* Certificate Title */}
              <h3 className="cert-card__title">{cert.title}</h3>

              {/* Organization & Issuer info */}
              <div className="cert-card__meta">
                <div className="cert-card__meta-row">
                  <span className="cert-card__meta-label">Issued by</span>
                  <span className="cert-card__meta-val cert-card__meta-val--highlight">{cert.issuer}</span>
                </div>

                {cert.program && (
                  <div className="cert-card__meta-row">
                    <span className="cert-card__meta-label">Program</span>
                    <span className="cert-card__meta-val">{cert.program}</span>
                  </div>
                )}

                {cert.conductedBy && (
                  <div className="cert-card__meta-row">
                    <span className="cert-card__meta-label">Conducted by</span>
                    <span className="cert-card__meta-val">{cert.conductedBy}</span>
                  </div>
                )}

                {cert.organization && cert.organization !== cert.issuer && (
                  <div className="cert-card__meta-row">
                    <span className="cert-card__meta-label">Organization</span>
                    <span className="cert-card__meta-val">{cert.organization}</span>
                  </div>
                )}
              </div>

              {/* Achievement or Certificate ID badge */}
              <div className="cert-card__verification">
                {cert.achievement ? (
                  <div className="cert-card__achievement">
                    <Sparkles size={14} className="cert-card__achievement-icon" aria-hidden="true" />
                    <span>{cert.achievement}</span>
                  </div>
                ) : (
                  <div className="cert-card__id">
                    <ShieldCheck size={14} className="cert-card__id-icon" aria-hidden="true" />
                    <span>ID: {cert.certificateId}</span>
                  </div>
                )}
              </div>

              {/* Skills Tags */}
              <div className="cert-card__skills">
                {cert.skills.map((skill) => (
                  <span key={skill} className="cert-card__skill-pill">
                    {skill}
                  </span>
                ))}
              </div>

              {/* Actions Footer */}
              <div className="cert-card__footer">
                <button
                  type="button"
                  className="cert-card__btn-view"
                  onClick={() => openCert(cert)}
                  aria-label={`View ${cert.title} certificate`}
                >
                  <Eye size={15} aria-hidden="true" />
                  <span>View Certificate</span>
                </button>

                <a
                  href={cert.pdfUrl}
                  download={`${cert.title.replace(/\s+/g, '_')}_Certificate.pdf`}
                  className="cert-card__btn-download"
                  title="Download PDF"
                  aria-label={`Download ${cert.title} certificate PDF`}
                >
                  <Download size={14} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>

      {/* Certificate Modal rendered via portal directly to body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCert && (
              <motion.div
                className="cert-modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-labelledby="cert-modal-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeCert();
                }}
              >
                <motion.div
                  className="cert-modal-panel"
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 14 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Modal Header */}
                  <div className="cert-modal-head">
                    <div className="cert-modal-head__info">
                      <span className="cert-modal-head__category">{activeCert.category}</span>
                      <h3 id="cert-modal-title" className="cert-modal-head__title">
                        {activeCert.title}
                      </h3>
                      <p className="cert-modal-head__sub">
                        Issued by <strong>{activeCert.issuer}</strong>
                        {activeCert.program ? ` · ${activeCert.program}` : ''}
                        {' · '}
                        {activeCert.issueDate}
                      </p>
                    </div>

                    <div className="cert-modal-head__actions">
                      <a
                        href={activeCert.pdfUrl}
                        download={`${activeCert.title.replace(/\s+/g, '_')}_Certificate.pdf`}
                        className="btn btn--secondary cert-modal__dl-btn"
                      >
                        <Download size={15} aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>

                      <button
                        type="button"
                        className="cert-modal-head__close"
                        onClick={closeCert}
                        aria-label="Close certificate preview"
                      >
                        <X size={20} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Certificate Image View */}
                  <div className="cert-modal-body">
                    <div className="cert-modal-image-wrap">
                      <img
                        src={activeCert.previewImage}
                        alt={`${activeCert.title} Certificate`}
                        className="cert-modal-image"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Modal Footer Credentials info */}
                  <div className="cert-modal-foot">
                    <div className="cert-modal-foot__creds">
                      {activeCert.achievement && (
                        <span className="cert-modal-foot__item">
                          <Sparkles size={14} className="cert-modal-foot__icon" />
                          <strong>Achievement:</strong> {activeCert.achievement}
                        </span>
                      )}
                      {activeCert.certificateId && (
                        <span className="cert-modal-foot__item">
                          <FileCheck2 size={14} className="cert-modal-foot__icon" />
                          <strong>Certificate ID:</strong> {activeCert.certificateId}
                        </span>
                      )}
                    </div>

                    <a
                      href={activeCert.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-modal-foot__ext"
                    >
                      <span>Open PDF in new tab</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
