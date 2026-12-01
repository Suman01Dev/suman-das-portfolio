import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Database, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { submitContact } from '../services/api';
import type { Profile } from '../types/portfolio';

interface ContactSectionProps {
  profile: Profile;
  totalInquiries: number;
  onInquirySaved: (newTotal: number) => void;
}

export function ContactSection({
  profile,
  totalInquiries,
  onInquirySaved
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState('Product Build');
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
        text: `Message #${result.submission.id} saved to PostgreSQL! Thanks for reaching out, ${result.submission.name}.`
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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">
            <Mail size={14} />
            Direct Studio Line
          </span>
          <h2 className="section-title">Let&apos;s Build Something Memorable</h2>
          <p className="section-subtitle">
            Have a product idea, engineering role, or architecture challenge? Drop a note—this
            form validates through Node.js &amp; Express and writes straight to PostgreSQL.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="glass-card"
            style={{ display: 'grid', gap: '0.85rem' }}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <a href={`mailto:${profile.email}`} className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={18} color="var(--accent-cyan)" />
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Email</div>
                  <div style={{ fontWeight: 600 }}>{profile.email}</div>
                </div>
              </div>
              <ExternalLink size={15} color="var(--text-muted)" />
            </a>

            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={18} color="var(--accent-emerald)" />
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Phone</div>
                  <div style={{ fontWeight: 600 }}>{profile.phone}</div>
                </div>
              </div>
              <ExternalLink size={15} color="var(--text-muted)" />
            </a>

            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="contact-link-card"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <ExternalLink size={18} color="var(--accent-indigo)" />
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>LinkedIn</div>
                  <div style={{ fontWeight: 600 }}>linkedin.com/in/suman-das-dev01</div>
                </div>
              </div>
              <ExternalLink size={15} color="var(--text-muted)" />
            </a>

            <div className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <MapPin size={18} color="var(--accent-amber)" />
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Base</div>
                  <div style={{ fontWeight: 600 }}>{profile.location}</div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.75rem 0.92rem',
                borderRadius: '11px',
                background: 'var(--accent-glow)',
                border: '1px solid var(--border-strong)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem'
              }}
            >
              <Database size={15} color="var(--accent-cyan)" />
              <span>{totalInquiries} messages logged in PostgreSQL</span>
            </div>
          </motion.div>

          <motion.form
            className="glass-card form-grid"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="form-row-2">
              <div>
                <label className="field-label" htmlFor="contact-name">
                  Name *
                </label>
                <input
                  id="contact-name"
                  className="field-input"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Alex Rivera"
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
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div>
                <label className="field-label" htmlFor="contact-company">
                  Team / Organization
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
                  <option value="Product Build">Product Build</option>
                  <option value="Full-Time Role">Full-Time Role</option>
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
                placeholder="Tell me what you're building or exploring..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`alert-banner ${feedback.type}`}
              >
                {feedback.text}
              </motion.div>
            )}

            <motion.button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              whileTap={{ scale: 0.98 }}
            >
              <Send size={16} />
              <span>{submitting ? 'Persisting to PostgreSQL...' : 'Send Message'}</span>
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
