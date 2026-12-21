import { content } from '../../constants/content';

export default function Skills() {
  const { skills } = content;

  return (
    <section id="skills" className="portfolio-section">
      <div className="section-heading" data-reveal>
        <p className="eyebrow"><span className="eyebrow-line" /> Technical toolkit</p>
        <h2>{skills.title}</h2>
        <p>{skills.subtitle}</p>
      </div>
      <div className="skills-grid" data-reveal data-reveal-stagger>
        {skills.items.map(({ name, icon: Icon, color, proficiency, barColor }) => (
          <article className="skill-card" key={name}>
            <div className="skill-card-heading">
              <Icon className={color} size={28} aria-hidden="true" />
              <h3>{name}</h3>
            </div>
            <div className="skill-progress" role="progressbar" aria-label={`${name} proficiency`}
              aria-valuemin={0} aria-valuemax={100} aria-valuenow={parseFloat(proficiency)}>
              <div className={`skill-progress-fill ${barColor}`} style={{ width: proficiency }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
