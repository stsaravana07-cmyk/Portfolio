import { ArrowUp, BadgeCheck, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{PROFILE_CONFIG.fullName}</span>
          <span className="footer__role">
            {PROFILE_CONFIG.roleTitle} ·{' '}
            <MapPin size={13} className="footer__pin" aria-hidden="true" />{' '}
            {PROFILE_CONFIG.location}
          </span>
          <div className="footer__badges">
            <span className="footer__badge footer__badge--availability">
              <span className="footer__badge-dot" aria-hidden="true" />
              <span>Availability: Immediate</span>
            </span>
            <span className="footer__badge footer__badge--visa">
              <BadgeCheck size={13} aria-hidden="true" />
              <span>Visit Visa</span>
            </span>
          </div>
        </div>

        <div className="footer__links">
          <a href={`mailto:${PROFILE_CONFIG.email}`} className="footer__link">
            <Mail size={15} aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={PROFILE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="footer__link"
          >
            <Linkedin size={15} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="footer__link"
          >
            <Github size={15} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a href="#top" className="footer__top" aria-label="Back to top">
            <ArrowUp size={15} aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {PROFILE_CONFIG.fullName}</p>
      </div>
    </footer>
  );
}
