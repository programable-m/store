'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export type Product = {
  id: string
  name: string
  tagline: string
  price: number
  image: string
}

type StoreValue = {
  count: number
  selected: Product | null
  addToCart: (product: Product) => void
  clearCart: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0)
  const [selected, setSelected] = useState<Product | null>(null)

  const addToCart = useCallback((product: Product) => {
    setCount((c) => c + 1)
    setSelected(product)
  }, [])

  const clearCart = useCallback(() => {
    setCount(0)
    setSelected(null)
  }, [])

  const value = useMemo(
    () => ({ count, selected, addToCart, clearCart }),
    [count, selected, addToCart, clearCart],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within a StoreProvider')
  return ctx
}
