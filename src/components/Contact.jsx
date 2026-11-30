import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';
import { SECTION_REVEAL } from './MotionPrimitives';
import './Contact.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status.type === 'error') {
      setStatus({ type: '', message: '' });
    }
  };

  const handleCopy = async (value, fieldKey) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldKey);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const fullName = formState.fullName.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim();
    const message = formState.message.trim();

    if (!fullName || !email || !subject || !message) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields before sending your message.',
      });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    const mailSubject = encodeURIComponent(
      subject || `Opportunity Inquiry — ${fullName}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${email}\n\n${message}`
    );

    setTimeout(() => {
      try {
        window.location.href = `mailto:${PROFILE_CONFIG.email}?subject=${mailSubject}&body=${mailBody}`;
        setIsSubmitting(false);
        setStatus({
          type: 'success',
          message: `Draft opened in your email client for ${PROFILE_CONFIG.email}.`,
        });
      } catch {
        setIsSubmitting(false);
        setStatus({
          type: 'error',
          message: `Could not open your email client. Please email ${PROFILE_CONFIG.email} directly.`,
        });
      }
    }, 280);
  };

  return (
    <section id="contact" className="section contact-section">
      <motion.div className="container" {...SECTION_REVEAL}>
        <div className="section-header">
          <h2 className="section-title">
            Have an Opportunity? Let&apos;s Build Something Great.
          </h2>
        </div>

        <div className="contact__grid">
          {/* Left Card — Contact Information */}
          <div className="contact__card contact__card--info">
            <div className="contact__card-head">
              <span className="contact__eyebrow">LET&apos;S CONNECT</span>
              <p className="contact__card-subtitle">
                Available for full-time roles, freelance builds, and technical collaborations.
              </p>
            </div>

            <div className="contact__card-items">
              <div className="contact__item">
                <a
                  href={`mailto:${PROFILE_CONFIG.email}`}
                  className="contact__item-link"
                  aria-label={`Email ${PROFILE_CONFIG.email}`}
                >
                  <span className="contact__icon">
                    <Mail size={17} aria-hidden="true" />
                  </span>
                  <div className="contact__item-body">
                    <span className="contact__item-label">Email</span>
                    <span className="contact__item-value">{PROFILE_CONFIG.email}</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="contact__copy"
                  onClick={() => handleCopy(PROFILE_CONFIG.email, 'email')}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="contact__item">
                <a
                  href={PROFILE_CONFIG.phoneHref}
                  className="contact__item-link"
                  aria-label={`Call ${PROFILE_CONFIG.phoneDisplay}`}
                >
                  <span className="contact__icon">
                    <Phone size={17} aria-hidden="true" />
                  </span>
                  <div className="contact__item-body">
                    <span className="contact__item-label">Phone</span>
                    <span className="contact__item-value">{PROFILE_CONFIG.phoneDisplay}</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="contact__copy"
                  onClick={() => handleCopy(PROFILE_CONFIG.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="contact__item contact__item--static">
                <div className="contact__item-link">
                  <span className="contact__icon">
                    <MapPin size={17} aria-hidden="true" />
                  </span>
                  <div className="contact__item-body">
                    <span className="contact__item-label">Location</span>
                    <span className="contact__item-value">{PROFILE_CONFIG.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact__quick-actions">
              <a href={`mailto:${PROFILE_CONFIG.email}`} className="btn btn--primary">
                <Mail size={15} aria-hidden="true" />
                <span>Email Me</span>
              </a>
              <a href={PROFILE_CONFIG.phoneHref} className="btn btn--secondary">
                <Phone size={15} aria-hidden="true" />
                <span>Call Me</span>
              </a>
            </div>

            <div className="contact__links-group">
              <div className="contact__social-grid">
                <a
                  href={PROFILE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social-card"
                >
                  <span className="contact__social-icon">
                    <Linkedin size={16} aria-hidden="true" />
                  </span>
                  <span className="contact__social-text">
                    <span className="contact__social-title">LinkedIn</span>
                    <span className="contact__social-sub">Connect</span>
                  </span>
                  <ArrowUpRight size={14} className="contact__social-arrow" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social-card"
                >
                  <span className="contact__social-icon">
                    <Github size={16} aria-hidden="true" />
                  </span>
                  <span className="contact__social-text">
                    <span className="contact__social-title">GitHub</span>
                    <span className="contact__social-sub">Repositories</span>
                  </span>
                  <ArrowUpRight size={14} className="contact__social-arrow" aria-hidden="true" />
                </a>
              </div>

              <div className="contact__resume-row">
                <a
                  href={PROFILE_CONFIG.resumeFilePath}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__resume-card"
                >
                  <span className="contact__resume-icon">
                    <Eye size={16} aria-hidden="true" />
                  </span>
                  <span className="contact__resume-text">
                    <span className="contact__resume-title">View Resume (PDF)</span>
                    <span className="contact__resume-sub">Full CV &amp; Project Summary</span>
                  </span>
                  <ArrowUpRight size={14} className="contact__resume-arrow" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE_CONFIG.resumeFilePath}
                  download={PROFILE_CONFIG.resumeDownloadName}
                  className="contact__resume-download"
                  aria-label="Download Resume PDF"
                  title="Download Resume (PDF)"
                >
                  <Download size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Card — Contact Form */}
          <form className="contact__card contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__card-head">
              <h3 className="contact__form-heading">SEND ME A MESSAGE</h3>
              <p className="contact__card-subtitle">
                Have a project or opportunity in mind? I&apos;d love to hear from you.
              </p>
            </div>

            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="contact-fullName" className="contact__label">
                  Full Name
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formState.fullName}
                  onChange={handleChange}
                  className="contact__input"
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formState.email}
                  onChange={handleChange}
                  className="contact__input"
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-subject" className="contact__label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="Role or inquiry subject"
                value={formState.subject}
                onChange={handleChange}
                className="contact__input"
              />
            </div>

            <div className="contact__field contact__field--grow">
              <label htmlFor="contact-message" className="contact__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Write your message..."
                value={formState.message}
                onChange={handleChange}
                className="contact__input contact__textarea"
              />
            </div>

            <div className="contact__form-actions">
              <button
                type="submit"
                className="btn btn--primary contact__submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="contact__spinner" aria-hidden="true" />
                    <span>Opening Email...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    <span>Send via Email App</span>
                  </>
                )}
              </button>
              <span className="contact__note-inline">
                Opens your default mail client (<code>mailto:</code>)
              </span>
            </div>

            {status.message && (
              <p
                className={`contact__status contact__status--${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.type === 'error' ? (
                  <AlertCircle size={16} aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={16} aria-hidden="true" />
                )}
                <span>{status.message}</span>
              </p>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
}
