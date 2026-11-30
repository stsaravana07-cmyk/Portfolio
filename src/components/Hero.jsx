import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import portraitImg from '../assets/profile.jpg';
import { HERO_CONTENT, PROFILE_CONFIG, SKILLS_LIST } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import './Hero.css';

const STAGGER_CONTAINER = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const FADE_UP = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Subtle 3D tilt for the portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePortraitMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const resetPortraitTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE_CONFIG.email}`;
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          <motion.div
            className="hero__content"
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={FADE_UP} className="hero__availability">
              <span className="hero__pulse" aria-hidden="true" />
              <span>{PROFILE_CONFIG.availability}</span>
            </motion.div>

            <motion.p variants={FADE_UP} className="hero__name">
              {PROFILE_CONFIG.fullName}
            </motion.p>

            <motion.h1 variants={FADE_UP} className="hero__headline">
              <span className="hero__headline-line">{HERO_CONTENT.headlineLine1}</span>{' '}
              <span className="hero__headline-accent">{HERO_CONTENT.headlineLine2}</span>
            </motion.h1>

            <motion.p variants={FADE_UP} className="hero__subtext">
              {HERO_CONTENT.supportingText}
            </motion.p>

            <motion.div variants={FADE_UP} className="hero__ctas">
              <a href="#projects" className="btn btn--primary">
                <span>View My Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a
                href={PROFILE_CONFIG.resumeFilePath}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                <Eye size={16} aria-hidden="true" />
                <span>View Resume</span>
              </a>

              <a
                href={PROFILE_CONFIG.resumeFilePath}
                download={PROFILE_CONFIG.resumeDownloadName}
                className="btn btn--secondary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a href="#contact" className="btn btn--ghost">
                <Mail size={16} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            <motion.div variants={FADE_UP} className="hero__meta">
              <span className="hero__meta-item">
                <MapPin size={14} className="hero__meta-icon" aria-hidden="true" />
                <span>{PROFILE_CONFIG.location}</span>
              </span>

              <span className="hero__meta-sep" aria-hidden="true">
                ·
              </span>

              <a
                href={PROFILE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hero__meta-link"
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <span className="hero__meta-sep" aria-hidden="true">
                ·
              </span>

              <a
                href={PROFILE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hero__meta-link"
              >
                <Linkedin size={14} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span className="hero__meta-sep" aria-hidden="true">
                ·
              </span>

              <button
                type="button"
                className="hero__copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>{PROFILE_CONFIG.email}</span>
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Portrait in spinning gradient ring frame */}
          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <motion.div
              className="portrait-ring"
              style={{ rotateX, rotateY, transformPerspective: 1100 }}
              onMouseMove={handlePortraitMove}
              onMouseLeave={resetPortraitTilt}
            >
              <div className="portrait-ring__card">
                {/* Portrait — black bg removed via mix-blend-mode: lighten */}
                <img
                  src={portraitImg}
                  alt="Saravana Muthu S — Full Stack Python Developer"
                  className="portrait-img"
                  loading="eager"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Continuous Tech Stack Marquee */}
        <motion.div
          className="hero__marquee"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          aria-label="Technical stack strip"
        >
          <div className="hero__marquee-track">
            {[...SKILLS_LIST, ...SKILLS_LIST].map((skill, idx) => (
              <div key={`${skill.name}-${idx}`} className="hero__marquee-item">
                <TechIcon iconKey={skill.iconKey} size={16} />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
