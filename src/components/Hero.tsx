const terminalLines = [
  { prompt: '~', text: 'whoami', output: 'xanshi — professional skid, terrible cs2 movement player, general dumbass' },
  { prompt: '~', text: 'WAKE.UP', output: 'you are sleeping. the rich take and the non suffer. its time something was done.' },
  { prompt: '~', text: 'status', output: 'online — doing something stupid and asking ai' },
] as const

export function Hero() {
  return (
    <section className="relative px-6 pb-20 pt-16 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1 font-mono text-xs text-cyan-300/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          signal acquired · personal node
        </div>

        <h1 className="font-display text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
            Xanshi
          </span>{''}
          .net
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
          I vibe code software that feels inevitable — sharp tools, calm interfaces, and
          systems that stay out of the way until you need them.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#signal"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
          >
            Explore signal
            <span aria-hidden className="text-zinc-500">
              →
            </span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-white/20 hover:bg-white/10"
          >
            Get in touch
          </a>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-cyan-500/5 backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-mono text-xs text-zinc-500">zsh — xanshi@local</span>
          </div>
          <div className="space-y-3 p-5 font-mono text-sm sm:p-6">
            {terminalLines.map(({ prompt, text, output }) => (
              <div key={text} className="space-y-1">
                <p className="text-zinc-500">
                  <span className="text-cyan-400">{prompt}</span>{' '}
                  <span className="text-violet-300">{text}</span>
                </p>
                <p className="pl-4 text-zinc-300">{output}</p>
              </div>
            ))}
            <p className="text-zinc-500">
              <span className="text-cyan-400">~</span>{' '}
              <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400/80" />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
