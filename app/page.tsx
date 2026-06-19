import { CartProvider } from "@/context/cart-context"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { FeaturedProducts } from "@/components/featured-products"

export default function HomePage() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
      </main>
    </CartProvider>
  )
}
