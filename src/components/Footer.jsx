import { content } from '../constants/content';

export default function Footer() {
  const { socials, text } = content.footer;
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>{text}</p>
        <nav aria-label="Footer navigation">
          <a href="/#home">Home</a>
          <a href="/#projects">Projects</a>
          <a href="/#experience-education">Experience</a>
          <a href="/#contacts">Contact</a>
        </nav>
        <div className="footer-socials">
          {socials.map(({ icon: Icon, link }, index) => (
            <a key={link} href={link} target="_blank" rel="noopener noreferrer"
              aria-label={['GitHub', 'LinkedIn', 'Instagram'][index]}>
              <Icon size={19} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
