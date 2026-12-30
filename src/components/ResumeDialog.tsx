import { useEffect, useRef } from 'react';
import { experience, profile } from '../data/portfolio';
import { useDialogLightDismiss } from '../utils/useDialogLightDismiss';
import { CloseIcon, PrintIcon } from './Icons';

interface ResumeDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeDialog({ open, onClose }: ResumeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useDialogLightDismiss(dialogRef);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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
      id="resume-dialog"
      aria-labelledby="resume-dialog-title"
      onClose={handleCloseEvent}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-shell">
        <div className="dialog-header">
          <div>
            <h1 id="resume-dialog-title" className="dialog-title">
              ATS Resume Preview
            </h1>
            <p className="dialog-subtitle">
              Single-column US format populated from <code>src/data/portfolio.ts</code>. Click Print to save a clean white-paper PDF.
            </p>
          </div>
          <button
            type="button"
            className="dialog-close-btn"
            aria-label="Close resume preview"
            autoFocus
            onClick={() => dialogRef.current?.close()}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="dialog-body">
          <div className="resume-sheet">
            <div className="resume-header">
              <div className="resume-name">{profile.name}</div>
              <div className="resume-contact-line">
                {profile.location} ({profile.timezone}) · {profile.email} · {profile.linkedinLabel} · {profile.githubLabel}
              </div>
              <div className="resume-role-title">{profile.role}</div>
            </div>

            <div>
              <div className="resume-section-title">Summary</div>
              <p>{profile.resumeSummary}</p>
            </div>

            <div>
              <div className="resume-section-title">Core Competencies</div>
              <ul className="resume-bullets">
                {profile.coreCompetencies.map((row) => (
                  <li key={row.group}>
                    <strong>{row.group}:</strong> {row.items}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="resume-section-title">Experience</div>
              {experience.map((item) => (
                <div key={item.id} className="resume-entry">
                  <div className="resume-entry-head">
                    <span>
                      {item.role} — {item.organization}
                    </span>
                    <span className="resume-entry-date">
                      {item.location} | {item.period}
                    </span>
                  </div>
                  <ul className="resume-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div>
              <div className="resume-section-title">Education &amp; Languages</div>
              <ul className="resume-bullets">
                <li>{profile.education}</li>
                <li>
                  <strong>Languages:</strong> {profile.languages}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="dialog-footer">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <PrintIcon />
            <span>Print / Save as PDF</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
