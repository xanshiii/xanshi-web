import { DiagnosticsBreakdown } from './DiagnosticsBreakdown'

const terminalLines = [
  { prompt: '~', text: 'whoami', output: 'xanshi — professional skid, terrible cs2 movement player, general dimwit' },
  { prompt: '~', text: 'WAKE.UP', output: 'you are sleeping. the rich take and the non suffer. its time something was done.' },
  { prompt: '~', text: 'status', output: 'online — doing something stupid and asking ai' },
] as const

export function Hero() {
  return (
    <section className="relative px-6 pb-20 pt-16 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 font-mono text-xs text-neutral-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-stone-500 opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-stone-400" />
          </span>
          signal acquired · personal node
        </div>

        <div className="relative isolate">
          <DiagnosticsBreakdown />
          <div className="relative z-10">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-neutral-50 sm:text-6xl lg:text-7xl">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-neutral-100 via-stone-300 to-neutral-500 bg-clip-text text-transparent">
                Xanshi.net
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400 sm:text-xl">
              I vibe code software that feels inevitable — sharp tools, calm interfaces, and
              systems that stay out of the way until you need them.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#signal"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-100 px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-white"
          >
            Explore signal
            <span aria-hidden className="text-neutral-500">
              →
            </span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/50 px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-neutral-700 hover:bg-neutral-900"
          >
            Get in touch
          </a>
        </div>

        <div
          data-diag-terminal-anchor
          className="mt-14 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/70 shadow-2xl shadow-black/40 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 border-b border-neutral-800 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-neutral-600" />
            <span className="h-3 w-3 rounded-full bg-neutral-600" />
            <span className="h-3 w-3 rounded-full bg-neutral-600" />
            <span className="ml-2 font-mono text-xs text-neutral-600">zsh — xanshi@local</span>
          </div>
          <div className="space-y-3 p-5 font-mono text-sm sm:p-6">
            {terminalLines.map(({ prompt, text, output }) => (
              <div key={text} className="space-y-1">
                <p className="text-neutral-600">
                  <span className="text-stone-400">{prompt}</span>{' '}
                  <span className="text-neutral-300">{text}</span>
                </p>
                <p className="pl-4 text-neutral-400">{output}</p>
              </div>
            ))}
            <p className="text-neutral-600">
              <span className="text-stone-400">~</span>{' '}
              <span className="inline-block h-4 w-2 animate-pulse bg-stone-500/80" />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
