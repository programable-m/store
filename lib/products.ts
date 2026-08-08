import type { Product } from '@/components/store-provider'

export const products: Product[] = [
  {
    id: 'rgb-mechanical-keyboard',
    name: 'RGB Mechanical Keyboard',
    tagline: 'Hot-swappable switches, per-key lighting',
    price: 79,
    image: '/product-keyboard.png',
  },
  {
    id: 'wireless-gaming-mouse',
    name: 'Wireless Gaming Mouse',
    tagline: '26K DPI sensor, 70h battery',
    price: 45,
    image: '/product-mouse.png',
  },
  {
    id: 'large-mousepad',
    name: 'Large Mousepad',
    tagline: '900 × 400mm, stitched edges',
    price: 15,
    image: '/product-mousepad.png',
  },
  {
    id: 'laptop-sleeve',
    name: 'Laptop Sleeve',
    tagline: 'Water-resistant felt, fits 13"–16"',
    price: 22,
    image: '/product-sleeve.png',
  },
  {
    id: 'noise-cancelling-headset',
    name: 'Headset with Noise Cancellation',
    tagline: 'Hybrid ANC, detachable boom mic',
    price: 65,
    image: '/product-headset.png',
  },
  {
    id: 'wireless-microphone-kit',
    name: 'Wireless Microphone Kit',
    tagline: '2 receivers + phone transmitter',
    price: 39,
    image: '/product-microphone.png',
  },
]
