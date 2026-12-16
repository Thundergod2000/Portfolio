import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import type { PortfolioEnv } from '../data';

interface ContactProps {
  env: Pick<PortfolioEnv, 'email' | 'location' | 'github' | 'linkedIn'>;
}

export default function Contact({ env }: ContactProps) {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">Contact</p>
            <h2 className="mt-4 max-w-xl text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Let&rsquo;s talk about your next project.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Have a project or role in mind? Reach out by email, or connect on LinkedIn and GitHub.
            </p>
          </div>

          <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <ul>
              {env.email ? (
                <li className="border-b border-border">
                  <a
                    href={`mailto:${env.email}`}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        Email
                      </span>
                      <span className="mt-1 block break-all text-text transition-colors group-hover:text-accent">
                        {env.email}
                      </span>
                    </span>
                    <Mail className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                  </a>
                </li>
              ) : null}
              {env.location ? (
                <li className="flex items-center justify-between gap-4 border-b border-border py-4">
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      Location
                    </span>
                    <span className="mt-1 block text-text">{env.location}</span>
                  </span>
                  <MapPin className="h-4 w-4 shrink-0 text-muted" />
                </li>
              ) : null}
              {env.linkedIn ? (
                <li className="border-b border-border">
                  <a
                    href={env.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        LinkedIn
                      </span>
                      <span className="mt-1 block text-text transition-colors group-hover:text-accent">
                        Connect
                      </span>
                    </span>
                    <span className="flex items-center gap-2 text-muted transition-colors group-hover:text-accent">
                      <Linkedin className="h-4 w-4" />
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </li>
              ) : null}
              {env.github ? (
                <li className="border-b border-border">
                  <a
                    href={env.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        GitHub
                      </span>
                      <span className="mt-1 block text-text transition-colors group-hover:text-accent">
                        View repositories
                      </span>
                    </span>
                    <span className="flex items-center gap-2 text-muted transition-colors group-hover:text-accent">
                      <Github className="h-4 w-4" />
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
