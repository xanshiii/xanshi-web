const pillars = [
  {
    id: 'build',
    label: '01 / build',
    title: 'I',
    description:
      'From prototypes to production — React, TypeScript, and APIs wired with intent. I care about the last 10% as much as the first commit.',
    accent: 'stone',
  },
  {
    id: 'systems',
    label: '02 / systems',
    title: 'Dont',
    description:
      'Infra, observability, and performance aren’t afterthoughts. I like stacks that are boring at 3am and delightful at 3pm.',
    accent: 'slate',
  },
  {
    id: 'craft',
    label: '03 / craft',
    title: 'Know',
    description:
      'Dark UIs, crisp typography, motion that means something. Good interface design is compression — less noise, more signal.',
    accent: 'neutral',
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
  stone: 'group-hover:border-stone-600/40 group-hover:shadow-stone-900/50',
  slate: 'group-hover:border-slate-600/40 group-hover:shadow-slate-900/50',
  neutral: 'group-hover:border-neutral-600/40 group-hover:shadow-neutral-900/50',
}

const accentLabel: Record<(typeof pillars)[number]['accent'], string> = {
  stone: 'text-stone-500',
  slate: 'text-slate-500',
  neutral: 'text-neutral-500',
}

export function FeaturesGrid() {
  return (
    <>
      <section id="signal" className="border-t border-neutral-800/80 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
            signal
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-50 sm:text-4xl">
            What do i do with these ai generated boxes
          </h2>
          <p className="mt-4 max-w-xl text-neutral-500">
            Who knows, enjoy this ai generated text
          </p>

          <ul className="mt-12 grid gap-5 sm:grid-cols-3">
            {pillars.map(({ id, label, title, description, accent }) => (
              <li key={id}>
                <article
                  className={`group h-full rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 shadow-lg shadow-black/20 transition duration-300 hover:bg-neutral-900/80 ${accentRing[accent]}`}
                >
                  <p className={`font-mono text-xs ${accentLabel[accent]}`}>{label}</p>
                  <h3 className="mt-4 text-lg font-medium text-neutral-100">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-500">{description}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="stack" className="border-t border-neutral-800/80 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
            stack
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-50 sm:text-4xl">
            Games in rotation
          </h2>
          <p className="mt-4 max-w-xl text-neutral-500">
            Yeah I mostly suck at all of them but hey I play them so what
          </p>

          <ul className="mt-10 flex flex-wrap gap-2">
            {stack.map((item) => (
              <li key={item}>
                <span className="inline-block rounded-lg border border-neutral-800 bg-neutral-900/50 px-4 py-2 font-mono text-sm text-neutral-400 transition hover:border-neutral-700 hover:bg-neutral-800/80 hover:text-neutral-200">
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
