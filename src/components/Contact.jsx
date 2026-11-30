import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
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

export function Contact() {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedField, setCopiedField] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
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
    const { fullName, email, subject, message } = formState;

    const mailSubject = encodeURIComponent(
      subject.trim() || `Opportunity Inquiry — ${fullName.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${PROFILE_CONFIG.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatusMessage(`Draft opened in your email client for ${PROFILE_CONFIG.email}.`);
  };

  return (
    <section id="contact" className="section">
      <motion.div className="container" {...SECTION_REVEAL}>
        <div className="section-header">
          <h2 className="section-title">
            Have an Opportunity? Let&apos;s Build Something Great.
          </h2>
        </div>

        <div className="contact__grid">
          <div className="contact__card">
            <div className="contact__card-items">
              <div className="contact__item">
                <span className="contact__icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <div className="contact__item-body">
                  <span className="contact__item-label">Email</span>
                  <a href={`mailto:${PROFILE_CONFIG.email}`} className="contact__item-value">
                    {PROFILE_CONFIG.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact__copy"
                  onClick={() => handleCopy(PROFILE_CONFIG.email, 'email')}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <div className="contact__item">
                <span className="contact__icon">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <div className="contact__item-body">
                  <span className="contact__item-label">Phone</span>
                  <a href={PROFILE_CONFIG.phoneHref} className="contact__item-value">
                    {PROFILE_CONFIG.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact__copy"
                  onClick={() => handleCopy(PROFILE_CONFIG.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <div className="contact__item">
                <span className="contact__icon">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div className="contact__item-body">
                  <span className="contact__item-label">Location</span>
                  <span className="contact__item-value">{PROFILE_CONFIG.location}</span>
                </div>
              </div>
            </div>

            <div className="contact__quick-actions">
              <a href={`mailto:${PROFILE_CONFIG.email}`} className="btn btn--primary">
                <Mail size={16} aria-hidden="true" />
                <span>Email Me</span>
              </a>
              <a href={PROFILE_CONFIG.phoneHref} className="btn btn--secondary">
                <Phone size={16} aria-hidden="true" />
                <span>Call Me</span>
              </a>
            </div>

            <div className="contact__social-row">
              <a
                href={PROFILE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact__social-link"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={PROFILE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact__social-link"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={PROFILE_CONFIG.resumeFilePath}
                download={PROFILE_CONFIG.resumeDownloadName}
                className="contact__social-link"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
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

            <div className="contact__field">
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
              <button type="submit" className="btn btn--primary">
                <Send size={16} aria-hidden="true" />
                <span>Send via Email App</span>
              </button>
              <span className="contact__note-inline">Opens your default mail client (`mailto:`)</span>
            </div>

            {statusMessage && (
              <p className="contact__status" role="status">
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
}
