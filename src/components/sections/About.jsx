import { content } from '../../constants/content';

export default function About() {
  const { about } = content;

  return (
    <section id="about" className="about-section">
      <div className="about-panel" data-reveal>
        <div>
          <h2>{about.title}</h2>
          <p>{about.description}</p>
        </div>
        <div className="about-stats">
          {about.stats.map(({ value, label }) => (
            <div className="about-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
