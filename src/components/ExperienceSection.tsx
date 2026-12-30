import { experience, profile } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">Trajectory</p>
            <h2 id="experience-heading" className="section-title">
              Experience
            </h2>
          </div>
          <p className="section-desc">
            A cohesive track record connecting regulated financial customer service, institutional operations &amp; data quality, and hands-on product building.
          </p>
        </div>

        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.id} className="timeline-item">
              <div className="timeline-period">{item.period}</div>
              <div className="timeline-content">
                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-org">
                  {item.organization} · {item.location}
                </div>
                <p className="timeline-summary">{item.summary}</p>
                <ul className="timeline-bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="education-note">
          <div>
            <strong>Education:</strong> {profile.education}
          </div>
          <div>
            <strong>Languages:</strong> {profile.languages}
          </div>
        </div>
      </div>
    </section>
  );
}
