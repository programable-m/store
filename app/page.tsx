import { StoreProvider } from '@/components/store-provider'
import { SiteHeader } from '@/components/site-header'
import { HeroSlider } from '@/components/hero-slider'
import { FeaturedProducts } from '@/components/featured-products'
import { OrderForm } from '@/components/order-form'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <StoreProvider>
      <SiteHeader />
      <main>
        <HeroSlider />
        <FeaturedProducts />
        <OrderForm />
      </main>
      <SiteFooter />
    </StoreProvider>
  )
}
