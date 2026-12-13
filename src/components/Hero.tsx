import { motion, useReducedMotion } from 'motion/react';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative flex min-h-[85svh] items-center overflow-hidden py-32 lg:py-40">
      <div aria-hidden="true" className="hero-background pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
              Madhu Dora
            </h1>
            <p className="text-xl text-muted mb-6 leading-relaxed">
              Generative AI and Fullstack Developer
            </p>
            <p className="font-mono text-sm text-accent mb-10">
              Mumbai
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="px-8 py-4 bg-accent hover:bg-accent/90 text-bg font-bold rounded-xl transition-all">
                View work
              </a>
              <a href="#contact" className="px-8 py-4 bg-surface hover:bg-border text-text font-bold rounded-xl border border-border transition-all">
                Get in touch
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
