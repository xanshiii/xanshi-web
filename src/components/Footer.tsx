const socials = [
  { href: 'https://github.com', label: 'GitHub', external: true },
  { href: 'mailto:rss@xanshi.net', label: 'Email', external: true },
] as const

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="border-t border-white/5 bg-zinc-950/80 px-6 py-14 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold text-zinc-100">
            Let&apos;s hop on{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
              CS2
            </span>
            .
          </p>
          <p className="mt-3 max-w-md text-sm text-zinc-400">
            hows it going. this is the last piece of text im editing in this ai generate mess.
          </p>
          <a
            href="mailto:rss@xanshi.net"
            className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-cyan-400 transition hover:text-cyan-300"
          >
            rss@xanshi.net
            <span aria-hidden>↗</span>
          </a>
        </div>

        <div className="flex flex-col items-start gap-4 sm:items-end">
          <ul className="flex gap-4">
            {socials.map(({ href, label, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="font-mono text-sm text-zinc-400 transition hover:text-zinc-100"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs text-zinc-600">
            © {year} xanshi.net · all systems nominal
          </p>
        </div>
      </div>
    </footer>
  )
}
