import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'light'
  );

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="w-full flex justify-center pt-6 px-4 absolute top-0 z-50">
      <nav className="bg-surface/60 backdrop-blur-xl shadow-glass border border-border/50 rounded-full px-6 py-3 flex items-center justify-between w-full max-w-5xl transition-all duration-300">
        <Link to="/" className="text-xl font-black text-textPrimary tracking-tight hover:scale-105 transition-transform">
          Pragat<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-bold text-textSecondary">
          <a href="/#home" className="hover:text-accent transition-colors">Home</a>
          <a href="/#about" className="hover:text-accent transition-colors">About</a>
          <a href="/#skills" className="hover:text-accent transition-colors">Skills</a>
          <a href="/#projects" className="hover:text-accent transition-colors">Projects</a>
          <a href="/#contacts" className="hover:text-accent transition-colors">Contact</a>
        </div>

        {/* Right side icons & button */}
        <div className="hidden md:flex items-center space-x-4">
          <button 
            onClick={toggleTheme} 
            className="p-2 text-textSecondary hover:text-accent hover:bg-background/80 rounded-full transition-all"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <a href="/#contacts" className="bg-gradient-to-r from-accent to-purple-600 hover:from-accentHover hover:to-purple-700 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(14,165,233,0.3)] hover:shadow-[0_0_20px_rgba(14,165,233,0.5)] hover:-translate-y-0.5">
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-2">
          <button 
            onClick={toggleTheme} 
            className="p-2 text-textSecondary hover:text-accent rounded-full transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button 
            className="p-2 text-textPrimary rounded-full hover:bg-background/80 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-24 left-4 right-4 bg-surface/90 backdrop-blur-xl border border-border/50 rounded-3xl shadow-glass p-6 flex flex-col space-y-4 md:hidden z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <a href="/#home" className="text-textPrimary font-bold hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="/#about" className="text-textPrimary font-bold hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="/#skills" className="text-textPrimary font-bold hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Skills</a>
          <a href="/#projects" className="text-textPrimary font-bold hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Projects</a>
          <a href="/#contacts" className="text-textPrimary font-bold hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          <div className="pt-4 border-t border-border/50 mt-2">
            <a href="/#contacts" className="bg-gradient-to-r from-accent to-purple-600 text-white px-6 py-3 rounded-full text-sm font-bold block text-center shadow-[0_0_15px_rgba(14,165,233,0.3)]" onClick={() => setIsMobileMenuOpen(false)}>
              Hire Me
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
