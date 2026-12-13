import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PortfolioEnv } from '../data';

interface NavProps {
  env: Pick<PortfolioEnv, 'github' | 'linkedIn'>;
}

export default function Nav({ env }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visibleSections[0]) {
        setActiveSection(visibleSections[0].target.id);
      }
    }, { rootMargin: '-20% 0px -65% 0px' });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Main navigation" className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'bg-bg border-b border-border py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a
          href="#about"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display text-xl font-bold tracking-tight"
        >
          Madhu Dora
        </motion.a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              aria-current={activeSection === item.toLowerCase() ? 'location' : undefined}
              className={`${activeSection === item.toLowerCase() ? 'text-accent' : ''} hover:text-accent transition-colors`}
            >
              {item}
            </a>
          ))}
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <button
            type="button"
            className="md:hidden p-2 hover:bg-surface hover:text-accent rounded-full transition-colors"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a href={env.github} target='_blank' rel="noopener noreferrer" aria-label="GitHub" className="p-2 hover:bg-surface hover:text-accent rounded-full transition-colors"><Github className="w-5 h-5" /></a>
          <a href={env.linkedIn} target='_blank' rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 hover:bg-surface hover:text-accent rounded-full transition-colors"><Linkedin className="w-5 h-5" /></a>
        </motion.div>
      </div>

      <div id="mobile-navigation" className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden max-w-7xl mx-auto px-6 pt-4`}>
        <div className="flex flex-col gap-1 border-t border-border pt-3 text-sm font-medium">
          {NAV_ITEMS.map((item) => {
            const section = item.toLowerCase();

            return (
              <a
                key={item}
                href={`#${section}`}
                aria-current={activeSection === section ? 'location' : undefined}
                className={`rounded-md px-3 py-2 ${activeSection === section ? 'text-accent' : 'text-muted'} hover:text-accent transition-colors`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
