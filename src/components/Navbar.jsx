import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const savedScrollYRef = useRef(0);
  const pendingTargetRef = useRef(null);
  const drawerRef = useRef(null);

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
    const mediaQuery = window.matchMedia('(min-width: 961px)');
    const handleViewportChange = (event) => {
      if (event.matches) setMobileOpen(false);
    };
    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const scrollY = window.scrollY;
    savedScrollYRef.current = scrollY;

    const html = document.documentElement;
    const body = document.body;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';

    if (drawerRef.current) {
      drawerRef.current.scrollTop = 0;
    }

    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';

      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, savedScrollYRef.current);
      html.style.scrollBehavior = prevBehavior;

      const pendingHref = pendingTargetRef.current;
      if (pendingHref) {
        pendingTargetRef.current = null;
        const target = document.querySelector(pendingHref);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (window.history?.pushState) {
            window.history.pushState(null, '', pendingHref);
          }
        }
      }
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  const handleMobileNavClick = (event, href) => {
    event.preventDefault();
    pendingTargetRef.current = href;
    setMobileOpen(false);
  };

  const handleDrawerBackdropClick = (event) => {
    if (!event.target.closest('a, button')) {
      closeMenu();
    }
  };

  return (
    <>
      <header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${mobileOpen ? 'navbar--open' : ''}`}
      >
        <div className="container navbar__inner">
          <a
            href="#top"
            className="navbar__brand"
            aria-label="Saravana Muthu S — Back to top"
            onClick={(event) => {
              if (mobileOpen) handleMobileNavClick(event, '#top');
            }}
          >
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
      </header>

      {/* Mobile Drawer — portaled to body so header backdrop-filter never traps fixed positioning */}
      {createPortal(
        <div
          ref={drawerRef}
          id="mobile-navigation"
          className={`navbar__drawer ${mobileOpen ? 'is-open' : ''}`}
          aria-hidden={!mobileOpen}
          onClick={handleDrawerBackdropClick}
        >
          <div className="navbar__drawer-inner">
            <nav className="navbar__drawer-links" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="navbar__drawer-link"
                  onClick={(event) => handleMobileNavClick(event, item.href)}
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
                onClick={(event) => handleMobileNavClick(event, '#contact')}
                tabIndex={mobileOpen ? 0 : -1}
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
