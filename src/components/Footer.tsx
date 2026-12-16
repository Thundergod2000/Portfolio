import { Github, Linkedin, Mail } from 'lucide-react';
import type { PortfolioEnv } from '../data';

interface FooterProps {
  env: Pick<PortfolioEnv, 'github' | 'linkedIn' | 'email'>;
}

export default function Footer({ env }: FooterProps) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© 2026 Madhu Dora</p>
        <div className="flex items-center gap-1">
          {env.github ? (
            <a
              href={env.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 transition-colors hover:text-accent"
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
              className="p-2 transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : null}
          {env.email ? (
            <a
              href={`mailto:${env.email}`}
              aria-label="Email"
              className="p-2 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
