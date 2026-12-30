import { useState } from 'react';
import { profile } from '../data/portfolio';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, DocumentIcon } from './Icons';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-layout">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 id="contact-heading" className="section-title" style={{ marginBottom: '1rem' }}>
              Available for remote operations, product &amp; automation roles.
            </h2>
            <p className="contact-lead">
              Best fit for Technical Implementation / Solutions Specialist, Product Operations, RevOps &amp; AI Automation, or Fintech / Compliance Ops teams hiring across LATAM with full US timezone overlap.
            </p>
            <div className="contact-actions">
              <button type="button" className="btn btn-primary" onClick={handleCopyEmail}>
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Email copied' : 'Copy Email'}</span>
              </button>
              <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                <span>Send Email</span>
                <ArrowUpRightIcon />
              </a>
              <button type="button" className="btn btn-ghost" onClick={onOpenResume}>
                <DocumentIcon />
                <span>View Resume</span>
              </button>
            </div>
            <p className="copy-status" role="status" aria-live="polite">
              {copied ? `Copied ${profile.email} to clipboard.` : ''}
            </p>
          </div>

          <aside className="contact-panel" aria-label="Contact details">
            <div className="contact-row">
              <span className="contact-label">Email</span>
              <span className="contact-value">{profile.email}</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">Location &amp; Overlap</span>
              <span className="contact-value">
                {profile.location} · {profile.timezone}
              </span>
            </div>
            <div className="contact-row">
              <span className="contact-label">Status</span>
              <span className="contact-value">{profile.availability}</span>
            </div>
            <div className="social-links">
              <a
                href={profile.linkedin}
                className="inline-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href={profile.github}
                className="inline-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
