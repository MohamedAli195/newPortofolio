export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
        <a href="#top" className="font-head font-bold text-primary">
          Mohamed<span className="text-purple-500">.</span>
        </a>
        <nav className="flex gap-6">
          <a href="#about" className="text-sm text-secondary hover:text-primary transition-colors">
            About
          </a>
          <a href="#skills" className="text-sm text-secondary hover:text-primary transition-colors">
            Skills
          </a>
          <a href="#projects" className="text-sm text-secondary hover:text-primary transition-colors">
            Projects
          </a>
          <a href="#contact" className="text-sm text-secondary hover:text-primary transition-colors">
            Contact
          </a>
        </nav>
        <p className="text-sm text-secondary">
          © 2026 Mohamed Ali. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
