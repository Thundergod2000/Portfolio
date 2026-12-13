import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data';

const isExternalUrl = (url?: string) => Boolean(url && /^https?:\/\//i.test(url));

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12">Projects</h2>

        <div>
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="border-t border-border py-10 first:border-t-0"
            >
              <div aria-hidden="true" className="project-visual mb-8 h-56 rounded-xl border border-border sm:h-80" />
              <div className="flex items-start justify-between gap-6">
                <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  {project.title}
                </h3>
                <div className="flex shrink-0 gap-2">
                  {isExternalUrl(project.github) ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="p-2 text-muted hover:bg-surface hover:text-accent rounded-md transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  ) : null}
                  {isExternalUrl(project.live) ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live`}
                      className="p-2 text-muted hover:bg-surface hover:text-accent rounded-md transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div>
                  <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">Problem</h4>
                  <p className="text-muted">{project.problem}</p>
                </div>
                <div>
                  <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">What I built</h4>
                  <p className="text-muted">{project.built}</p>
                </div>
                <div>
                  <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">Stack</h4>
                  <p className="text-muted">{project.stack.join(', ')}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
