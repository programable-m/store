'use client'

import { useEffect, useState } from 'react'
import { Search, ShoppingCart, X } from 'lucide-react'
import { useStore } from '@/components/store-provider'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const { count } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || searchOpen

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        solid
          ? 'border-b border-border bg-background/90 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-baseline gap-2" aria-label="Cadgety home">
          <span
            className={cn(
              'font-display text-xl font-bold tracking-tight',
              solid ? 'text-brand-gradient' : 'text-white',
            )}
          >
            Cadgety
          </span>
          <span
            lang="ar"
            dir="rtl"
            className={cn(
              'font-arabic text-sm',
              solid ? 'text-muted-foreground' : 'text-white/70',
            )}
          >
            كادجتي
          </span>
        </a>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((o) => !o)}
            aria-expanded={searchOpen}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            className={cn(
              'grid size-10 place-items-center rounded-full transition-colors',
              solid ? 'text-foreground hover:bg-secondary' : 'text-white hover:bg-white/15',
            )}
          >
            {searchOpen ? <X className="size-5" /> : <Search className="size-5" />}
          </button>

          <a
            href="#order"
            aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}
            className={cn(
              'relative grid size-10 place-items-center rounded-full transition-colors',
              solid ? 'text-foreground hover:bg-secondary' : 'text-white hover:bg-white/15',
            )}
          >
            <ShoppingCart className="size-5" />
            {count > 0 && (
              <span className="brand-gradient absolute right-1 top-1 grid min-w-4 place-items-center rounded-full px-1 text-[10px] font-semibold leading-4 text-white">
                {count}
              </span>
            )}
          </a>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-border bg-background px-5 py-3">
          <form
            className="mx-auto flex max-w-6xl items-center gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              autoFocus
              type="search"
              placeholder="Search keyboards, mice, headsets…"
              aria-label="Search products"
              className="h-9 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </form>
        </div>
      )}
    </header>
  )
}
