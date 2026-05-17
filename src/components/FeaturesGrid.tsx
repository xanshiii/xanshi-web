const pillars = [
  {
    id: 'build',
    label: '01 / build',
    title: 'I',
    description:
      'From prototypes to production — React, TypeScript, and APIs wired with intent. I care about the last 10% as much as the first commit.',
    accent: 'cyan',
  },
  {
    id: 'systems',
    label: '02 / systems',
    title: 'Dont',
    description:
      'Infra, observability, and performance aren’t afterthoughts. I like stacks that are boring at 3am and delightful at 3pm.',
    accent: 'violet',
  },
  {
    id: 'craft',
    label: '03 / craft',
    title: 'Know',
    description:
      'Dark UIs, crisp typography, motion that means something. Good interface design is compression — less noise, more signal.',
    accent: 'fuchsia',
  },
] as const

const stack = [
  'Counter Strike 2',
  'Geometry Dash',
  'Watchdogs 1/2',
  'Portal 1/2',
  'Half life 1/2/3',
  'Ultrakill',
] as const

const accentRing: Record<(typeof pillars)[number]['accent'], string> = {
  cyan: 'group-hover:shadow-cyan-500/10 group-hover:border-cyan-500/30',
  violet: 'group-hover:shadow-violet-500/10 group-hover:border-violet-500/30',
  fuchsia: 'group-hover:shadow-fuchsia-500/10 group-hover:border-fuchsia-500/30',
}

const accentLabel: Record<(typeof pillars)[number]['accent'], string> = {
  cyan: 'text-cyan-400',
  violet: 'text-violet-400',
  fuchsia: 'text-fuchsia-400',
}

export function FeaturesGrid() {
  return (
    <>
      <section id="signal" className="border-t border-white/5 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">
            signal
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            What do i do with these ai generated boxes
          </h2>
          <p className="mt-4 max-w-xl text-zinc-400">
            Who knows, enjoy this ai generated text
          </p>

          <ul className="mt-12 grid gap-5 sm:grid-cols-3">
            {pillars.map(({ id, label, title, description, accent }) => (
              <li key={id}>
                <article
                  className={`group h-full rounded-2xl border border-white/10 bg-zinc-900/40 p-6 shadow-lg transition duration-300 hover:bg-zinc-900/70 ${accentRing[accent]}`}
                >
                  <p className={`font-mono text-xs ${accentLabel[accent]}`}>{label}</p>
                  <h3 className="mt-4 text-lg font-medium text-zinc-100">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{description}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="stack" className="border-t border-white/5 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-widest text-violet-400/80">
            stack
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Games in rotation
          </h2>
          <p className="mt-4 max-w-xl text-zinc-400">
            Yeah I mostly suck at all of them but hey I play them so what
          </p>

          <ul className="mt-10 flex flex-wrap gap-2">
            {stack.map((item) => (
              <li key={item}>
                <span className="inline-block rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-mono text-sm text-zinc-300 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-200">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
