'use client'

import Image from 'next/image'
import { Plus } from 'lucide-react'
import { products } from '@/lib/products'
import { useStore } from '@/components/store-provider'

export function FeaturedProducts() {
  const { addToCart, selected } = useStore()

  return (
    <section id="products" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.3em] text-brand">
              Featured
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Peripherals worth the desk space
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-pretty text-muted-foreground">
            Six essentials, tested by us. Free delivery and cash on delivery across the country.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id} className="group">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  aria-label={`Add ${product.name} to cart`}
                  className="brand-gradient absolute bottom-3 right-3 grid size-11 place-items-center rounded-full text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
                >
                  <Plus className="size-5" />
                </button>
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-semibold leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{product.tagline}</p>
                </div>
                <span className="shrink-0 font-display text-base font-semibold">
                  ${product.price}
                </span>
              </div>

              {selected?.id === product.id && (
                <p className="mt-2 text-xs font-medium text-brand-alt">Added to your order</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
