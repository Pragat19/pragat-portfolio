import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  const main = useRef(null);
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      let id = hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* Keep the original fragment. */ }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  useLayoutEffect(() => {
    if (!main.current || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    const targets = [...main.current.querySelectorAll('[data-reveal]')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.remove('reveal-pending');
        target.classList.add('reveal-visible');
        observer.unobserve(target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });

    targets.forEach((target) => {
      if (target.getBoundingClientRect().top > window.innerHeight * 0.95) {
        target.classList.add('reveal-pending');
        observer.observe(target);
      }
    });
    const stopMotion = () => {
      if (!preference.matches) return;
      targets.forEach((target) => target.classList.remove('reveal-pending'));
      observer.disconnect();
    };
    preference.addEventListener('change', stopMotion);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', stopMotion);
      targets.forEach((target) => target.classList.remove('reveal-pending', 'reveal-visible'));
    };
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      <Navbar />
      <main ref={main} className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
