import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" aria-label="Saravana Muthu S — Back to top">
          <span className="navbar__monogram" aria-hidden="true">
            SM
          </span>
          <span className="navbar__brand-text">{PROFILE_CONFIG.brandHandle}</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="navbar__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            href={PROFILE_CONFIG.resumeFilePath}
            download={PROFILE_CONFIG.resumeDownloadName}
            className="btn btn--secondary btn--sm navbar__resume"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>
          <a href="#contact" className="btn btn--primary btn--sm navbar__hire">
            Contact
          </a>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`navbar__drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="navbar__drawer-links" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar__drawer-link"
              onClick={closeMenu}
              tabIndex={mobileOpen ? 0 : -1}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__drawer-actions">
          <a
            href={PROFILE_CONFIG.resumeFilePath}
            download={PROFILE_CONFIG.resumeDownloadName}
            className="btn btn--secondary"
            onClick={closeMenu}
            tabIndex={mobileOpen ? 0 : -1}
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </a>
          <a
            href="#contact"
            className="btn btn--primary"
            onClick={closeMenu}
            tabIndex={mobileOpen ? 0 : -1}
          >
            Get in Touch
          </a>
        </div>
      </div>
    </header>
  );
}
