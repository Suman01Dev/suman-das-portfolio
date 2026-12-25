import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { submitContact } from '../services/api';
import type { Profile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  profile: Profile;
  onInquirySaved: (newTotal: number) => void;
  onCursorChange: (label: string | null) => void;
}

export function ContactSection({
  profile,
  onInquirySaved,
  onCursorChange
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState('Full-Time Role');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const result = await submitContact({
        name,
        email,
        company,
        inquiryType,
        message
      });
      onInquirySaved(result.totalInquiries);
      setFeedback({
        type: 'success',
        text: `Thank you, ${result.submission.name}. Your message has been received and saved.`
      });
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to send message.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="curtain-footer-section">
      <div className="container">
        <span className="section-label">Start a Conversation</span>

        <h2 className="curtain-title">
          Let&apos;s work <span style={{ color: 'var(--accent-ember)' }}>together.</span>
        </h2>

        <div className="curtain-grid">
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '44ch' }}>
              Available for senior full-stack .NET, React, and Angular roles or distributed
              architecture collaborations worldwide.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a href={`mailto:${profile.email}`} className="pill-chip">
                <Mail size={15} color="var(--accent-ember)" />
                <span>{profile.email}</span>
              </a>

              <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="pill-chip">
                <Phone size={15} color="var(--accent-emerald)" />
                <span>{profile.phone}</span>
              </a>

              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="pill-chip"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>

              <span className="pill-chip">
                <MapPin size={15} color="var(--accent-cyan)" />
                <span>{profile.location}</span>
              </span>
            </div>
          </div>

          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div>
                <label className="field-label" htmlFor="contact-name">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  className="field-input"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Sarah Jenkins"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="contact-email">
                  Email *
                </label>
                <input
                  id="contact-email"
                  className="field-input"
                  type="email"
                  required
                  placeholder="sarah@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div>
                <label className="field-label" htmlFor="contact-company">
                  Company
                </label>
                <input
                  id="contact-company"
                  className="field-input"
                  type="text"
                  placeholder="Optional"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="contact-type">
                  Topic
                </label>
                <select
                  id="contact-type"
                  className="field-select"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                >
                  <option value="Full-Time Role">Full-Time Role</option>
                  <option value="Product Build">Product Build</option>
                  <option value="Architecture Consulting">Architecture Consulting</option>
                  <option value="Collaboration">Collaboration</option>
                </select>
              </div>
            </div>

            <div>
              <label className="field-label" htmlFor="contact-message">
                Message *
              </label>
              <textarea
                id="contact-message"
                className="field-textarea"
                required
                minLength={10}
                placeholder="Tell me about the role, architecture, or timeline..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {feedback && (
              <div className={`alert-banner ${feedback.type}`}>{feedback.text}</div>
            )}

            <div>
              <MagneticButton
                type="submit"
                disabled={submitting}
                onCursorChange={onCursorChange}
              >
                <Send size={15} />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </MagneticButton>
            </div>
          </form>
        </div>

        <footer className="footer-bottom">
          <span>© {new Date().getFullYear()} Suman Das — React · Node.js · PostgreSQL</span>
          <span>Ctrl+K Quick Jump</span>
        </footer>
      </div>
    </section>
  );
}
