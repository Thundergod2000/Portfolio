import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data';

const isExternalUrl = (url?: string) => Boolean(url && /^https?:\/\//i.test(url));

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="work" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">Selected Work</p>
            <h2 className="mt-4 text-4xl tracking-tight sm:text-5xl">Projects</h2>
          </div>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:block">
            {String(PROJECTS.length).padStart(2, '0')} selected
          </p>
        </div>

        <div className="mt-12">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="border-t border-border py-10 md:py-12"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-accent">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 text-3xl tracking-tight sm:text-4xl">{project.title}</h3>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {isExternalUrl(project.github) ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                    {isExternalUrl(project.live) ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} live`}
                        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                      >
                        Live site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>

                <dl className="grid gap-6 sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      Problem
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      What I built
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted">{project.built}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      Stack
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted">
                      {project.stack.join(', ')}
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
