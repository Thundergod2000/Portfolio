import { motion, useReducedMotion } from 'motion/react';
import { Code2 } from 'lucide-react';
import { SKILLS } from '../data';

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-16 md:py-24 bg-surface/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl font-bold mb-4">Enabling Business Growth Through Technology</h2>
            <p className="text-muted max-w-xl">
              Business priorities are translated into practical solutions that reduce friction, improve visibility, and elevate customer experience.
            </p>
          </div>
          <div className="flex items-center gap-2 text-accent font-mono text-sm">
            <Code2 className="w-4 h-4" />
            <span>Solution-focused delivery</span>
          </div>
        </div>

        <div className="space-y-3">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.category}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-2 rounded-lg border border-border bg-surface px-4 py-3 transition-colors hover:border-accent sm:flex-row sm:items-center"
            >
              <h3 className="font-bold sm:w-32 sm:shrink-0">{skill.category}</h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
