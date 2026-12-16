import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PortfolioEnv } from '../data';

interface NavProps {
  env: Pick<PortfolioEnv, 'github' | 'linkedIn'>;
}

export default function Nav({ env }: NavProps) {
  const [activeSection, setActiveSection] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/92 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-display text-lg font-medium tracking-tight text-text">
          Madhu Dora<span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-5">
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const section = item.toLowerCase();
              const isActive = activeSection === section;

              return (
                <a
                  key={item}
                  href={`#${section}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`border-b pb-0.5 text-sm transition-colors ${
                    isActive
                      ? 'border-accent text-text'
                      : 'border-transparent text-muted hover:text-text'
                  }`}
                >
                  {item}
                </a>
              );
            })}
          </nav>

          <span aria-hidden="true" className="hidden h-4 w-px bg-border md:block" />

          <div className="flex items-center gap-1">
            {env.github ? (
              <a
                href={env.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 text-muted transition-colors hover:text-accent"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : null}
            {env.linkedIn ? (
              <a
                href={env.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 text-muted transition-colors hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : null}
            <button
              type="button"
              className="p-2 text-muted transition-colors hover:text-accent md:hidden"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`${isMenuOpen ? 'block' : 'hidden'} border-t border-border bg-bg md:hidden`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col px-6 py-3">
          {NAV_ITEMS.map((item) => {
            const section = item.toLowerCase();

            return (
              <a
                key={item}
                href={`#${section}`}
                aria-current={activeSection === section ? 'location' : undefined}
                className={`border-b border-border/70 py-3 text-sm last:border-b-0 ${
                  activeSection === section ? 'text-accent' : 'text-muted'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
