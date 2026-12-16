import { EXPERIENCE } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-t border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">Experience</p>
        <h2 className="mt-4 text-4xl tracking-tight sm:text-5xl">Where I&rsquo;ve worked</h2>

        <div className="mt-12 space-y-12">
          {EXPERIENCE.map((role) => (
            <article
              key={role.company}
              className="grid gap-8 border-t border-border pt-8 lg:grid-cols-[1fr_2fr] lg:gap-14"
            >
              <div>
                <h3 className="text-3xl tracking-tight">{role.company}</h3>
                <p className="mt-2 font-mono text-sm text-accent">{role.period}</p>
              </div>

              <ul className="space-y-4">
                {role.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-4 text-base leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
