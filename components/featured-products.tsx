"use client"

import { ProductCard, type Product } from "@/components/product-card"

const PRODUCTS: Product[] = [
  {
    id: "real-home-2425",
    name: "Real Madrid Home 24/25",
    category: "Clubes Europeus",
    price: 159.9,
    image: "/jersey-real.png",
    badge: "Novo",
  },
  {
    id: "barca-home-2425",
    name: "Barcelona Home 24/25",
    category: "Clubes Europeus",
    price: 159.9,
    image: "/jersey-barca.png",
  },
  {
    id: "palmeiras-home",
    name: "Palmeiras Home 24/25",
    category: "Brasileirão",
    price: 139.9,
    image: "/jersey-palmeiras.png",
    badge: "Novo",
  },
  {
    id: "flamengo-home",
    name: "Flamengo Home 24/25",
    category: "Brasileirão",
    price: 139.9,
    image: "/jersey-flamengo.png",
  },
  {
    id: "brasil-retro-70",
    name: "Seleção Brasileira Retrô 1970",
    category: "Versões Retrô",
    price: 179.9,
    oldPrice: 219.9,
    image: "/jersey-brasil-retro.png",
    badge: "-20%",
  },
  {
    id: "corta-vento-fra",
    name: "Corta-Vento França",
    category: "Agasalhos",
    price: 219.9,
    image: "/jersey-cortavento.png",
  },
  {
    id: "psg-home",
    name: "PSG Home 24/25",
    category: "Clubes Europeus",
    price: 159.9,
    image: "/jersey-psg.png",
  },
  {
    id: "corinthians-home",
    name: "Corinthians Home 24/25",
    category: "Brasileirão",
    price: 139.9,
    oldPrice: 169.9,
    image: "/jersey-corinthians.png",
    badge: "-20%",
  },
]

export function FeaturedProducts() {
  return (
    <section id="produtos" className="bg-background py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-balance font-heading text-3xl font-black uppercase italic tracking-tighter text-foreground sm:text-4xl">
              Mantos em destaque
            </h2>
            <p className="mt-2 max-w-md text-pretty text-muted-foreground">
              As camisas mais pedidas pela torcida. Escolha o tamanho e adicione
              ao seu manto.
            </p>
          </div>
          <a
            href="#"
            className="hidden shrink-0 text-sm font-bold uppercase tracking-wide text-brand transition-colors hover:text-foreground sm:inline-flex"
          >
            Ver tudo
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
