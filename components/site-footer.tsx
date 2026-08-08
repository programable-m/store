const socials = [
  { name: 'Instagram', href: '#' },
  { name: 'Facebook', href: '#' },
  { name: 'TikTok', href: '#' },
  { name: 'YouTube', href: '#' },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Cadgety
            </span>
            <span lang="ar" dir="rtl" className="font-arabic text-sm text-white/60">
              كادجتي
            </span>
          </div>
          <p className="mt-2 text-sm text-white/50">
            © {new Date().getFullYear()} Cadgety. All rights reserved.
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {socials.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                className="border-b border-transparent pb-0.5 font-display text-sm text-white/70 transition-colors hover:border-white hover:text-white"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
