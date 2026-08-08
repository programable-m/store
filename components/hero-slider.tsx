'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const slides = [
  {
    title: 'Creative Tech',
    subtitle: 'Passionate about electronics',
    image: '/hero-creative-tech.png',
    alt: 'Futuristic tech workbench with electronic components lit in purple and blue',
  },
  {
    title: 'Future Ready',
    subtitle: 'Stay ahead in digital',
    image: '/hero-future-ready.png',
    alt: 'Glowing computer setup in a dark room with blue screen light',
  },
  {
    title: 'Ultimate Gear',
    subtitle: 'Connect with the best',
    image: '/hero-ultimate-gear.png',
    alt: 'Gaming keyboard, mouse and headset arranged on a dark surface',
  },
]

const DURATION = 6000

export function HeroSlider() {
  const [index, setIndex] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const go = useCallback((next: number) => {
    setIndex(((next % slides.length) + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer.current = setTimeout(() => go(index + 1), DURATION)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [index, go])

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Cadgety highlights"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.title}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${slides.length}`}
          aria-hidden={i !== index}
          className={cn(
            'absolute inset-0 transition-opacity duration-[1200ms] ease-in-out',
            i === index ? 'opacity-100' : 'opacity-0',
          )}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn(
              'object-cover transition-transform duration-[7000ms] ease-out',
              i === index ? 'scale-110' : 'scale-100',
            )}
          />
          <div className="absolute inset-0 bg-ink/60" />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                'linear-gradient(160deg, color-mix(in oklab, var(--brand) 55%, transparent) 0%, transparent 45%, color-mix(in oklab, var(--brand-alt) 45%, transparent) 100%)',
            }}
          />
        </div>
      ))}

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className={cn(
              'transition-all duration-700',
              i === index
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none absolute translate-y-4 opacity-0',
            )}
          >
            <p className="font-arabic text-xs uppercase tracking-[0.35em] text-white/70">
              Cadgety
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-balance text-white sm:text-7xl lg:text-8xl">
              {slide.title}
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base text-pretty text-white/80 sm:text-lg">
              {slide.subtitle}
            </p>
            <a
              href="#products"
              className="mt-9 inline-block border-b-2 border-white pb-1 font-display text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-brand-alt hover:text-brand-alt"
            >
              Shop Now
            </a>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-8 z-10 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="grid size-9 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15"
        >
          <ChevronLeft className="size-4" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}: ${slide.title}`}
              aria-current={i === index}
              className={cn(
                'h-1 rounded-full transition-all duration-300',
                i === index ? 'w-10 bg-white' : 'w-4 bg-white/40 hover:bg-white/70',
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="grid size-9 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </section>
  )
}
