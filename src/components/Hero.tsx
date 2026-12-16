import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_PHOTO_CREDIT } from '../data';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="top" className="pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              Mumbai, India
            </p>
            <h1 className="mt-5 text-6xl leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[5.4rem]">
              Madhu Dora
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted sm:text-xl">
              AI and fullstack developer building applications with{' '}
              <span className="text-text">RAG</span> and{' '}
              <span className="text-text">LLM integrations</span>.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 border-b-2 border-accent pb-1 text-sm font-medium text-text transition-colors hover:text-accent"
              >
                See selected work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="text-sm font-medium text-muted underline decoration-border underline-offset-8 transition-colors hover:text-text"
              >
                Get in touch
              </a>
            </div>
          </motion.div>

          <motion.figure
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="overflow-hidden rounded-sm border border-border bg-surface">
              <picture>
                <source media="(min-width: 768px)" srcSet="/images/hero-street-desktop.jpg" />
                <img
                  src="/images/hero-street-mobile.jpg"
                  width={1080}
                  height={1350}
                  alt="A person in a red hoodie walking past a sunlit wall patterned with tree shadows, with their own shadow cast beside them."
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] h-full w-full object-cover md:aspect-[3/2]"
                />
              </picture>
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span>Photograph: {HERO_PHOTO_CREDIT}</span>
              <span aria-hidden="true">Street study</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
