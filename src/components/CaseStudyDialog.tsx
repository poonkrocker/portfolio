import { useEffect, useRef } from 'react';
import type { CaseStudy } from '../data/portfolio';
import { useDialogLightDismiss } from '../utils/useDialogLightDismiss';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ArrowUpRightIcon, CloseIcon, StatusIcon } from './Icons';
import { statusToAttr } from '../utils/status';

interface CaseStudyDialogProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyDialog({ study, onClose }: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useDialogLightDismiss(dialogRef);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (study) {
      if (!dialog.open) {
        dialog.showModal();
      }
      const body = dialog.querySelector<HTMLElement>('.dialog-body');
      if (body) body.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [study]);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="case-study-dialog"
      aria-labelledby="case-dialog-title"
      onClose={handleCloseEvent}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {study && (
        <div className="dialog-shell">
          <div className="dialog-header">
            <div>
              <div className="case-meta-row" style={{ marginBottom: '0.55rem' }}>
                <span className="case-index">{study.index}</span>
                <span className="status-badge" data-status={statusToAttr(study.status)}>
                  <StatusIcon status={study.status} />
                  <span>{study.status}</span>
                </span>
                <span className="case-domain">{study.domain}</span>
              </div>
              <h1 id="case-dialog-title" className="dialog-title">
                {study.title}
              </h1>
              <p className="dialog-subtitle">{study.subtitle}</p>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              aria-label="Close case study"
              autoFocus
              onClick={() => dialogRef.current?.close()}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="dialog-body">
            <div className="scope-callout">
              <strong>Deployment scope:</strong> {study.productionScope}
            </div>

            <section className="dialog-section">
              <h2 className="dialog-section-heading">Business Problem</h2>
              <p className="dialog-prose">{study.problem}</p>
            </section>

            <section className="dialog-section">
              <h2 className="dialog-section-heading">System Architecture</h2>
              <ArchitectureDiagram diagramId={study.diagramId} caption={study.diagramCaption} />
            </section>

            <section className="dialog-section">
              <h2 className="dialog-section-heading">What Was Built</h2>
              <ul className="dialog-list">
                {study.solution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="dialog-section">
              <h2 className="dialog-section-heading">Key Engineering &amp; Product Decisions</h2>
              <ul className="dialog-list">
                {study.decisions.map((decision) => (
                  <li key={decision.title}>
                    <strong>{decision.title}:</strong> {decision.detail}
                  </li>
                ))}
              </ul>
            </section>

            <section className="dialog-section">
              <h2 className="dialog-section-heading">Observed Impact</h2>
              <ul className="dialog-list">
                {study.impact.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="dialog-section">
              <h2 className="dialog-section-heading">Stack</h2>
              <ul className="stack-list">
                {study.stack.map((tech) => (
                  <li key={tech} className="stack-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="dialog-footer">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {study.loomUrl ? (
                <a
                  href={study.loomUrl}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Watch 2-min Loom</span>
                  <ArrowUpRightIcon />
                </a>
              ) : (
                <span className="diagram-caption">
                  2-min English walkthrough video coming soon.
                </span>
              )}

              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  className="btn btn-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{study.liveLabel ?? 'Visit Live Site'}</span>
                  <ArrowUpRightIcon />
                </a>
              )}

              {study.repoUrl && (
                <a
                  href={study.repoUrl}
                  className="btn btn-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{study.repoLabel ?? 'View Repository'}</span>
                  <ArrowUpRightIcon />
                </a>
              )}
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
