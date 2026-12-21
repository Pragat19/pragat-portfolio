import { Briefcase, GraduationCap } from 'lucide-react';
import { content } from '../../constants/content';

function ExperienceDetails({ item }) {
  return (
    <ul className="profile-points">
      {item.points.map((point) => <li key={point}>{point}</li>)}
    </ul>
  );
}

export default function Education() {
  const { education, experience } = content;
  const current = experience.items.find((item) => item.duration.includes('Present'));
  const previous = experience.items.filter((item) => item !== current);

  return (
    <section id="experience-education" className="profile-section">
      <header className="section-heading" data-reveal>
        <p className="eyebrow"><span className="eyebrow-line" /> Career background</p>
        <h2>Experience & Education</h2>
      </header>
      <div className="profile-grid">
        <div className="profile-experience" data-reveal>
          <h3 className="profile-heading"><Briefcase size={21} aria-hidden="true" /> {experience.title}</h3>
          {current && (
            <article className="current-role">
              <div className="current-role-meta">
                <span className="current-badge"><span /> Current role</span>
                <span>{current.duration}</span>
              </div>
              <h4>{current.title}</h4>
              <p className="current-company">{current.company}</p>
              <ExperienceDetails item={current} />
            </article>
          )}
          <div className="past-roles">
            {previous.map((item) => (
              <article className="past-role" key={item.company}>
                <p className="profile-date">{item.duration}</p>
                <h4>{item.title}</h4>
                <p className="profile-company">{item.company}</p>
                <ExperienceDetails item={item} />
              </article>
            ))}
          </div>
        </div>
        <aside className="education-panel" data-reveal>
          <h3 className="profile-heading"><GraduationCap size={23} aria-hidden="true" /> {education.title}</h3>
          {education.items.map((item) => (
            <article className="education-record" key={item.degree}>
              <p className="profile-date">{item.duration}</p>
              <h4>{item.degree}</h4>
              <p className="profile-company">{item.institution}</p>
              <p className="education-score">{item.score}</p>
            </article>
          ))}
        </aside>
      </div>
    </section>
  );
}
