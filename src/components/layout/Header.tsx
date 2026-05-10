import { useState, useEffect } from 'react';
import { IoMenu } from 'react-icons/io5';

export default function Header() {
  const [theme, setTheme] = useState('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/70 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex justify-between items-center h-16 px-6">
          <a href="#top" className="font-head font-bold text-xl text-primary">
            Mohamed<span className="text-purple-500">.</span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            <a href="#about" className="text-sm font-medium text-secondary px-3 py-2 rounded-full hover:bg-white/10 transition-colors">
              About
            </a>
            <a href="#skills" className="text-sm font-medium text-secondary px-3 py-2 rounded-full hover:bg-white/10 transition-colors">
              Skills
            </a>
            <a href="#projects" className="text-sm font-medium text-secondary px-3 py-2 rounded-full hover:bg-white/10 transition-colors">
              Projects
            </a>
            <a href="#experience" className="text-sm font-medium text-secondary px-3 py-2 rounded-full hover:bg-white/10 transition-colors">
              Experience
            </a>
            <a href="#contact" className="text-sm font-medium text-secondary px-3 py-2 rounded-full hover:bg-white/10 transition-colors">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full bg-white/10 border border-white/20 text-secondary flex items-center justify-center text-sm transition-colors hover:border-white/30"
              title="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-9 h-9 rounded-full bg-white/10 border border-white/20 text-secondary flex items-center justify-center text-lg transition-colors hover:border-white/30"
              title="Menu"
            >
              {/* ☰ */}
              <IoMenu />

            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[60] bg-black/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 transition-opacity ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <button
          onClick={closeMobileMenu}
          className="absolute top-4 right-6 text-2xl text-secondary"
        >
          ✕
        </button>
        <a href="#about" onClick={closeMobileMenu} className="font-bold text-2xl text-secondary hover:text-purple-500 transition-colors">
          About
        </a>
        <a href="#skills" onClick={closeMobileMenu} className="font-bold text-2xl text-secondary hover:text-purple-500 transition-colors">
          Skills
        </a>
        <a href="#projects" onClick={closeMobileMenu} className="font-bold text-2xl text-secondary hover:text-purple-500 transition-colors">
          Projects
        </a>
        <a href="#experience" onClick={closeMobileMenu} className="font-bold text-2xl text-secondary hover:text-purple-500 transition-colors">
          Experience
        </a>
        <a href="#contact" onClick={closeMobileMenu} className="font-bold text-2xl text-secondary hover:text-purple-500 transition-colors">
          Contact
        </a>
      </div>
    </>
  );
}
