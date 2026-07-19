import { useEffect } from 'react';

export default function ThemeToggle() {
  // Ensure the theme class is present on load based on prefers-color-scheme
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) document.documentElement.classList.add('dark');
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded-md bg-white/30 backdrop-blur-xs text-primary hover:bg-white/50 transition"
    >
      Toggle Theme
    </button>
  );
}
