import { EXPERIENCE } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 bg-surface/50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12">Experience</h2>

        <div className="relative max-w-3xl border-l border-border pl-8">
          {EXPERIENCE.map((role) => (
            <article key={role.company} className="relative">
              <span aria-hidden="true" className="absolute -left-[38px] top-2 h-3 w-3 rounded-full bg-signal" />
              <div className="bg-surface border border-border rounded-xl p-6">
                <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-bold">{role.company}</h3>
                  <p className="font-mono text-sm text-accent">{role.period}</p>
                </div>
                <ul className="list-disc space-y-3 pl-5 text-muted">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
