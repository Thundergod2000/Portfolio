import { Github, Linkedin, Mail } from 'lucide-react';
import type { PortfolioEnv } from '../data';

interface FooterProps {
  env: Pick<PortfolioEnv, 'github' | 'linkedIn' | 'email'>;
}

export default function Footer({ env }: FooterProps) {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-muted text-sm">
          © 2026 Madhu Dora
        </p>
        <div className="flex gap-6">
          <a href={env.github} aria-label="GitHub" className="text-muted hover:text-accent transition-colors"><Github className="w-5 h-5" /></a>
          <a href={env.linkedIn} aria-label="LinkedIn" className="text-muted hover:text-accent transition-colors"><Linkedin className="w-5 h-5" /></a>
          <a href={`mailto:${env.email}`} aria-label="Email" className="text-muted hover:text-accent transition-colors"><Mail className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
}
