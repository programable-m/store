'use client'

import { useState } from 'react'
import { BadgeCheck, Truck } from 'lucide-react'
import { useStore } from '@/components/store-provider'

type Fields = { fullName: string; phone: string; city: string; address: string }
type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = { fullName: '', phone: '', city: '', address: '' }

const inputClass =
  'h-12 w-full rounded-lg border border-input bg-background px-4 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20'

export function OrderForm() {
  const { selected, count, clearCart } = useStore()
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState(false)

  function set(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Errors = {}
    if (fields.fullName.trim().length < 3) next.fullName = 'Please enter your full name.'
    if (fields.phone.replace(/\D/g, '').length < 8) next.phone = 'Enter a valid phone number.'
    if (fields.city.trim().length < 2) next.city = 'Please enter your city.'
    if (fields.address.trim().length < 10) next.address = 'Add a detailed address.'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    setDone(true)
    clearCart()
    setFields(empty)
  }

  return (
    <section id="order" className="scroll-mt-16 border-t border-border bg-secondary/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-brand">Order now</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Pay when it reaches your door
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground">
            No card, no account. Leave your details and our courier collects the payment on
            delivery.
          </p>

          <dl className="mt-8 space-y-4">
            <div className="flex gap-3">
              <Truck className="mt-0.5 size-5 shrink-0 text-brand-alt" aria-hidden="true" />
              <div>
                <dt className="font-display text-sm font-semibold">Delivery in 2–4 days</dt>
                <dd className="text-sm text-muted-foreground">Free on every order.</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <dt className="font-display text-sm font-semibold">Inspect before you pay</dt>
                <dd className="text-sm text-muted-foreground">Refuse it if it is not right.</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          {selected && (
            <div className="mb-6 flex items-center justify-between gap-4 rounded-lg bg-secondary px-4 py-3">
              <span className="text-sm font-medium">{selected.name}</span>
              <span className="text-sm text-muted-foreground">
                {count} item{count === 1 ? '' : 's'} · ${selected.price}
              </span>
            </div>
          )}

          {done ? (
            <div className="py-6 text-center">
              <div className="brand-gradient mx-auto grid size-12 place-items-center rounded-full text-white">
                <BadgeCheck className="size-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">Order received</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-pretty text-muted-foreground">
                We will call you shortly to confirm the delivery address.
              </p>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="mt-6 border-b-2 border-brand pb-0.5 font-display text-sm font-semibold uppercase tracking-[0.15em] text-brand"
              >
                Place another order
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="fullName" className="font-display text-sm font-medium">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  autoComplete="name"
                  placeholder="Amine Bennani"
                  value={fields.fullName}
                  onChange={(e) => set('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  className={inputClass}
                />
                {errors.fullName && (
                  <p className="text-xs text-destructive">{errors.fullName}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="font-display text-sm font-medium">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="06 12 34 56 78"
                  value={fields.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  className={inputClass}
                />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="city" className="font-display text-sm font-medium">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  autoComplete="address-level2"
                  placeholder="Casablanca"
                  value={fields.city}
                  onChange={(e) => set('city', e.target.value)}
                  aria-invalid={Boolean(errors.city)}
                  className={inputClass}
                />
                {errors.city && <p className="text-xs text-destructive">{errors.city}</p>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="address" className="font-display text-sm font-medium">
                  Detailed Address
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="Street, building, floor, apartment and any landmark"
                  value={fields.address}
                  onChange={(e) => set('address', e.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-base leading-relaxed outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
                {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
              </div>

              <button
                type="submit"
                className="brand-gradient mt-1 h-14 w-full rounded-lg font-display text-base font-semibold tracking-wide text-white transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
              >
                Cash on Delivery (COD)
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
