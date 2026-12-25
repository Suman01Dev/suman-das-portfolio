import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { submitContact } from '../services/api';
import type { HealthStatus, Profile } from '../types/portfolio';

interface ContactSectionProps {
  profile: Profile;
  health: HealthStatus | null;
  onInquirySaved: (newTotal: number) => void;
}

export function ContactSection({
  profile,
  health,
  onInquirySaved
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

  const dbConnected = health?.database?.connected ?? false;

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
        text: `Thank you, ${result.submission.name}. Your message has been received and saved securely.`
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
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="prestige-kicker">Direct Concierge</span>
          <h2 className="section-title">
            Let&apos;s Build Something <span className="editorial-accent">Unforgettable</span>
          </h2>
          <p className="section-subtitle">
            Available for senior full-stack engineering roles, distributed architecture
            engagements, and high-impact product builds worldwide.
          </p>
        </motion.div>

        <div className="contact-grid">
          <div className="luxury-card" style={{ display: 'grid', gap: '0.85rem', alignContent: 'start' }}>
            <a href={`mailto:${profile.email}`} className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Mail size={18} color="var(--accent-gold)" />
                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Direct Email</div>
                  <div style={{ fontWeight: 600 }}>{profile.email}</div>
                </div>
              </div>
              <ArrowUpRight size={16} color="var(--text-muted)" />
            </a>

            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Phone size={18} color="var(--accent-emerald)" />
                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Phone</div>
                  <div style={{ fontWeight: 600 }}>{profile.phone}</div>
                </div>
              </div>
              <ArrowUpRight size={16} color="var(--text-muted)" />
            </a>

            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="contact-link-card"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <ArrowUpRight size={18} color="var(--accent-cyan)" />
                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>LinkedIn</div>
                  <div style={{ fontWeight: 600 }}>linkedin.com/in/suman-das-dev01</div>
                </div>
              </div>
              <ArrowUpRight size={16} color="var(--text-muted)" />
            </a>

            <div className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <MapPin size={18} color="var(--accent-violet)" />
                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Location</div>
                  <div style={{ fontWeight: 600 }}>{profile.location}</div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                paddingTop: '0.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--accent-emerald)'
              }}
            >
              <span className="status-dot" />
              <span>
                {dbConnected
                  ? 'Direct Line Online · Typical response within 24 hours'
                  : 'Typical response within 24 hours'}
              </span>
            </div>
          </div>

          <form className="luxury-card form-grid" onSubmit={handleSubmit}>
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
                  Work Email *
                </label>
                <input
                  id="contact-email"
                  className="field-input"
                  type="email"
                  required
                  placeholder="sarah@enterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div>
                <label className="field-label" htmlFor="contact-company">
                  Company / Organization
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
                  Engagement Type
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
                How can we build together? *
              </label>
              <textarea
                id="contact-message"
                className="field-textarea"
                required
                minLength={10}
                placeholder="Share details about your team, system goals, or timeline..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {feedback && (
              <div className={`alert-banner ${feedback.type}`}>{feedback.text}</div>
            )}

            <button type="submit" className="btn btn-prestige" disabled={submitting}>
              <Send size={15} />
              <span>{submitting ? 'Sending...' : 'Send Direct Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
