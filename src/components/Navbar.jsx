import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const links = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience-education']
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link to="/" className="site-brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">
            <img src="/pragat_3d_avatar_transparent.png" alt="" aria-hidden="true" />
          </span>
          <span>Pragat Patel</span>
        </Link>
        <div className="desktop-links">
          {links.map(([label, id]) => <a key={id} href={`/#${id}`}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <button className="icon-action" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <a className="nav-contact" href="/#contacts">Contact</a>
          <button className="icon-action menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-links" id="mobile-navigation">
            {[...links, ['Contact', 'contacts']].map(([label, id]) => (
              <a key={id} href={`/#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
