import { useState } from 'react';
import {
  caseStudies,
  experiments,
  principles,
  profile,
  type CaseStudy,
} from './data/portfolio';
import { Header } from './components/Header';
import { CaseStudyCard } from './components/CaseStudyCard';
import { CaseStudyDialog } from './components/CaseStudyDialog';
import { ResumeDialog } from './components/ResumeDialog';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { ArrowRightIcon, ArrowUpRightIcon, DocumentIcon } from './components/Icons';

const CURRENT_YEAR = new Date().getFullYear();

export function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div id="top">
      <Header onOpenResume={() => setResumeOpen(true)} />

      <main className="site-main">
        {/* Hero */}
        <section className="hero" aria-labelledby="main-title">
          <div className="container">
            <p className="hero-eyebrow">{profile.eyebrow}</p>
            <h1 id="main-title" className="hero-title" tabIndex={-1}>
              {profile.role}
            </h1>
            <p className="hero-tagline">{profile.tagline}</p>

            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                <span>View Case Studies</span>
                <ArrowRightIcon />
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setResumeOpen(true)}
              >
                <DocumentIcon />
                <span>Open Resume</span>
              </button>
              <a
                href={profile.github}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon />
              </a>
            </div>

            <ul className="credentials-strip" aria-label="Career credentials">
              {profile.credentials.map((cred) => (
                <li key={cred.label} className="credential-item">
                  <span className="credential-label">{cred.label}</span>
                  <span className="credential-value">{cred.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Selected Work / Case Studies */}
        <section id="work" className="section" aria-labelledby="work-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">Selected Systems</p>
                <h2 id="work-heading" className="section-title">
                  Case Studies
                </h2>
              </div>
              <p className="section-desc">
                Four projects spanning AI document QA, live production webhook integrations, offline-first hospitality software, and dual-gateway SaaS billing.
              </p>
            </div>

            <div className="case-studies-list">
              {caseStudies.map((study) => (
                <CaseStudyCard
                  key={study.id}
                  study={study}
                  onInspect={(item) => setSelectedStudy(item)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Approach / Architecture Principles */}
        <section id="architecture" className="section" aria-labelledby="approach-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">How I Work</p>
                <h2 id="approach-heading" className="section-title">
                  Operational Approach
                </h2>
              </div>
              <p className="section-desc">
                Practical software shaped by running real operations—transparent about what runs in production daily vs. what is piloted or hardened.
              </p>
            </div>

            <div className="architecture-grid">
              {principles.map((item) => (
                <article key={item.number} className="principle-block">
                  <span className="principle-num">{item.number}</span>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-body">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <ExperienceSection />

        {/* Lab & Side Experiments */}
        <section id="experiments" className="section" aria-labelledby="experiments-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">Lab &amp; Side Experiments</p>
                <h2 id="experiments-heading" className="section-title">
                  Other Builds
                </h2>
              </div>
              <p className="section-desc">
                Smaller open-source utilities and creative explorations kept separate from core operations work.
              </p>
            </div>

            <ul className="experiments-list">
              {experiments.map((exp) => (
                <li key={exp.id} className="experiment-item">
                  <div className="experiment-head">
                    <span className="experiment-name">{exp.name}</span>
                    <span className="experiment-lang">{exp.language}</span>
                  </div>
                  <p className="experiment-desc">{exp.description}</p>
                  {exp.url && (
                    <a
                      href={exp.url}
                      className="inline-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{exp.linkLabel ?? 'View project'}</span>
                      <ArrowUpRightIcon />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            {profile.name} · {profile.location}
          </span>
          <span className="footer-mono">
            {CURRENT_YEAR} · {profile.websiteLabel}
          </span>
        </div>
      </footer>

      <CaseStudyDialog
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />

      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
