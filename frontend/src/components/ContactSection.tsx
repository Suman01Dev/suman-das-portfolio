import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Mail, MapPin, Phone, Send, Terminal } from 'lucide-react';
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
  const [receiptJson, setReceiptJson] = useState<string | null>(null);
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
      setReceiptJson(
        JSON.stringify(
          {
            status: '201 Created',
            storedIn: health?.database.engine || 'postgresql',
            id: result.submission.id,
            inquiryType: result.submission.inquiry_type,
            createdAt: result.submission.created_at
          },
          null,
          2
        )
      );
      setFeedback({
        type: 'success',
        text: `Received, ${result.submission.name}! Your inquiry (#${result.submission.id}) was persisted to PostgreSQL.`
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

  const livePreview =
    receiptJson ||
    JSON.stringify(
      {
        endpoint: 'POST /api/contact',
        payload: {
          name: name || 'Your Name',
          email: email || 'you@company.com',
          inquiryType,
          message: message ? `${message.slice(0, 42)}...` : 'Project or role details...'
        }
      },
      null,
      2
    );

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="coord-eyebrow">04 // DIRECT LINE &amp; API TERMINAL</span>
          <h2 className="section-title">Start a Conversation</h2>
          <p className="section-subtitle">
            Open to full-stack .NET, React, and Angular roles or architecture collaborations.
            Messages validate via Node.js &amp; Express and persist straight to PostgreSQL.
          </p>
        </motion.div>

        <div className="contact-grid">
          <div className="blueprint-card" style={{ display: 'grid', gap: '0.85rem' }}>
            <a href={`mailto:${profile.email}`} className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={17} color="var(--accent-cyan)" />
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    EMAIL
                  </div>
                  <div style={{ fontWeight: 600 }}>{profile.email}</div>
                </div>
              </div>
              <ExternalLink size={15} color="var(--text-muted)" />
            </a>

            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={17} color="var(--accent-emerald)" />
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    PHONE
                  </div>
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
                <ExternalLink size={17} color="var(--accent-amber)" />
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    LINKEDIN
                  </div>
                  <div style={{ fontWeight: 600 }}>linkedin.com/in/suman-das-dev01</div>
                </div>
              </div>
              <ExternalLink size={15} color="var(--text-muted)" />
            </a>

            <div className="contact-link-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <MapPin size={17} color="var(--accent-amber)" />
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    BASE
                  </div>
                  <div style={{ fontWeight: 600 }}>{profile.location}</div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--accent-emerald)'
              }}
            >
              <span className={`status-dot ${dbConnected ? '' : 'offline'}`} />
              <span>
                {dbConnected
                  ? 'API Healthy · Postgres Connected · Typical reply < 24h'
                  : 'API Standby · Typical reply < 24h'}
              </span>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.45rem'
                }}
              >
                <Terminal size={13} />
                <span>{receiptJson ? 'LIVE SERVER RESPONSE' : 'LIVE REQUEST PREVIEW'}</span>
              </div>
              <pre className="terminal-preview">{livePreview}</pre>
            </div>
          </div>

          <form className="blueprint-card form-grid" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div>
                <label className="field-label" htmlFor="contact-name">
                  NAME *
                </label>
                <input
                  id="contact-name"
                  className="field-input"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Hiring Manager / Founder"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="contact-email">
                  EMAIL *
                </label>
                <input
                  id="contact-email"
                  className="field-input"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div>
                <label className="field-label" htmlFor="contact-company">
                  COMPANY / TEAM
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
                  TOPIC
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
                MESSAGE *
              </label>
              <textarea
                id="contact-message"
                className="field-textarea"
                required
                minLength={10}
                placeholder="Share details about the role, architecture, or project scope..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {feedback && (
              <div className={`alert-banner ${feedback.type}`}>{feedback.text}</div>
            )}

            <button type="submit" className="btn btn-copper" disabled={submitting}>
              <Send size={15} />
              <span>{submitting ? 'Sending to PostgreSQL...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
