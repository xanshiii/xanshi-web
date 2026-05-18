const links = [
  { href: '#signal', label: 'Signal' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
] as const

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800/80 bg-neutral-950/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a
          href="#"
          className="font-mono text-sm font-medium tracking-tight text-neutral-100 transition-colors hover:text-stone-300"
        >
          xanshi<span className="text-stone-400">.</span>net
        </a>
        <ul className="flex items-center gap-1 sm:gap-2">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="rounded-lg px-3 py-1.5 font-mono text-xs text-neutral-500 transition-colors hover:bg-neutral-800/50 hover:text-neutral-200 sm:text-sm"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
