import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { content } from '../../constants/content';

export default function Hero() {
  const { hero } = content;

  return (
    <section id="home" className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Developer portfolio</p>
        <h1>{hero.name}<span>Full Stack & Mobile Developer</span></h1>
        <p className="hero-description">{hero.description}</p>
        <div className="hero-actions">
          <a className="primary-action" href="#projects">
            View projects <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="secondary-action" href="/Pragat Resume.pdf" download="Pragat_Patel_CV.pdf">
            <ArrowDownToLine size={18} aria-hidden="true" /> Download CV
          </a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          {hero.socials.map(({ icon: Icon, link }, index) => (
            <a key={link} href={link} target="_blank" rel="noopener noreferrer"
              aria-label={['Instagram', 'GitHub', 'LinkedIn'][index]}>
              <Icon size={19} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <div className="hero-portrait">
        <img src="/pragat.png" alt="Pragat Patel" fetchPriority="high" />
        <div className="portrait-caption">
          <span>Pragat Patel</span>
          <span>Full Stack Developer</span>
        </div>
      </div>
    </section>
  );
}
