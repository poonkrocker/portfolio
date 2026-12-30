import type { CaseStudy } from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ArrowRightIcon, ArrowUpRightIcon, StatusIcon } from './Icons';
import { statusToAttr } from '../utils/status';

interface CaseStudyCardProps {
  study: CaseStudy;
  onInspect: (study: CaseStudy) => void;
}

export function CaseStudyCard({ study, onInspect }: CaseStudyCardProps) {
  return (
    <article className="case-card" aria-labelledby={`case-title-${study.id}`}>
      <div className="case-card-main">
        <div className="case-meta-row">
          <span className="case-index">{study.index}</span>
          <span className="status-badge" data-status={statusToAttr(study.status)}>
            <StatusIcon status={study.status} />
            <span>{study.status}</span>
          </span>
          <span className="case-domain">{study.domain}</span>
        </div>

        <h3 id={`case-title-${study.id}`} className="case-title">
          {study.title}
        </h3>

        <p className="case-summary">{study.summary}</p>

        <div className="case-metrics">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="case-metric">
              <span className="case-metric-value">{metric.value}</span>
              <span className="case-metric-label">{metric.label}</span>
            </div>
          ))}
        </div>

        <ul className="stack-list" aria-label={`Technologies used in ${study.title}`}>
          {study.stack.map((tech) => (
            <li key={tech} className="stack-tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="case-card-actions">
          <button
            type="button"
            className="btn btn-primary"
            aria-label={`Inspect architecture and case study for ${study.title}`}
            onClick={() => onInspect(study)}
          >
            <span>Inspect Case Study</span>
            <ArrowRightIcon />
          </button>

          {study.liveUrl && (
            <a
              href={study.liveUrl}
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${study.liveLabel ?? 'Visit live site'} for ${study.title}`}
            >
              <span>{study.liveLabel ?? 'Live Site'}</span>
              <ArrowUpRightIcon />
            </a>
          )}

          {study.repoUrl && !study.liveUrl && (
            <a
              href={study.repoUrl}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${study.repoLabel ?? 'View repository'} for ${study.title}`}
            >
              <span>{study.repoLabel ?? 'Repository'}</span>
              <ArrowUpRightIcon />
            </a>
          )}
        </div>
      </div>

      <div className="case-card-visual">
        <ArchitectureDiagram diagramId={study.diagramId} caption={study.diagramCaption} />
      </div>
    </article>
  );
}
