"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Heart, Plane, Plus } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { formatBRL } from "@/lib/whatsapp"

export type Product = {
  id: string
  name: string
  category: string
  price: number
  oldPrice?: number
  image: string
  badge?: "Novo" | "-20%"
}

const SIZES = ["P", "M", "G", "GG"]

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem, openCart } = useCart()
  const [size, setSize] = useState("M")
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
    })
    setAdded(true)
    openCart()
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        {product.badge && (
          <span
            className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${
              product.badge === "Novo"
                ? "bg-foreground text-background"
                : "bg-brand text-brand-foreground"
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur transition-colors hover:text-brand"
          aria-label="Adicionar aos favoritos"
        >
          <Heart className="h-4 w-4" />
        </button>

        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {product.category}
        </p>
        <h3 className="mt-1 text-pretty font-semibold text-foreground">
          {product.name}
        </h3>

        {/* Etiqueta sob encomenda */}
        <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-brand">
          <Plane className="h-3 w-3" />
          Sob encomenda · Envio internacional
        </span>

        <div className="mt-3 flex items-center gap-2">
          <span className="font-heading text-lg font-bold text-foreground">
            {formatBRL(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatBRL(product.oldPrice)}
            </span>
          )}
        </div>

        {/* Seleção de tamanho */}
        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Tamanho">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-pressed={size === s}
              className={`h-8 w-9 rounded-md border text-xs font-bold transition-colors ${
                size === s
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border text-foreground hover:border-brand"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-2.5 text-sm font-bold uppercase tracking-wide text-brand-foreground transition-transform hover:scale-[1.02] active:scale-[0.99]"
        >
          {added ? (
            <>
              <Check className="h-4 w-4" /> Adicionado
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" /> Adicionar ao Manto
            </>
          )}
        </button>
      </div>
    </motion.article>
  )
}
