import { useState, useEffect } from 'react';
import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Stats from "./components/sections/Stats";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Header />
      <Hero />
      <About />
      <div className="h-px bg-white/10"></div>
      <Stats />
      <div className="h-px bg-white/10"></div>
      <Skills />
      <div className="h-px bg-white/10"></div>
      <Projects />
      <div className="h-px bg-white/10"></div>
      <Experience />
      <div className="h-px bg-white/10"></div>
      <Contact />
      <Footer />

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 w-12 h-12 rounded-full bg-purple-500 text-white border-none cursor-pointer flex items-center justify-center text-lg opacity-0 pointer-events-none transition-all shadow-lg shadow-purple-500/40 hover:translate-y-[-3px] ${
          showScrollTop ? 'opacity-100 pointer-events-auto' : ''
        }`}
        title="Back to top"
      >
        ↑
      </button>
    </>
  );
}
