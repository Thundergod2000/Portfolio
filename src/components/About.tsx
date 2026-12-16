import { SKILLS } from '../data';

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">About</p>

        <div className="mt-8 grid gap-10 md:grid-cols-[auto_1fr] md:gap-14">
          <img
            src="/images/madhu-profile.jpg"
            width={400}
            height={400}
            alt="Portrait of Madhu Dora"
            loading="lazy"
            decoding="async"
            className="h-28 w-28 rounded-sm border border-border object-cover object-[52%_32%] md:h-36 md:w-36"
          />

          <div>
            <h2 className="max-w-2xl text-3xl leading-tight tracking-tight sm:text-4xl">
              AI and fullstack developer, based in Mumbai.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              I&rsquo;m Madhu Dora. I build applications with retrieval-augmented generation
              (RAG) and integrate large language models into products, alongside full-stack
              work across frontend, backend, and cloud tooling.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">Toolkit</p>
          <dl className="mt-5 grid gap-x-10 sm:grid-cols-2">
            {SKILLS.map((skill) => (
              <div
                key={skill.category}
                className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border/70 py-3.5"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {skill.category}
                </dt>
                <dd className="text-sm leading-relaxed text-text">{skill.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
