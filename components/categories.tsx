"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const CATEGORIES = [
  {
    name: "Clubes Europeus",
    sub: "Temporada 24/25",
    image: "/cat-europeus.png",
    href: "#europeus",
    span: "lg:col-span-2",
  },
  {
    name: "Brasileirão",
    sub: "Nacionais",
    image: "/cat-brasileirao.png",
    href: "#brasileirao",
    span: "",
  },
  {
    name: "Seleções",
    sub: "Copas e Internacionais",
    image: "/cat-selecoes.png",
    href: "#selecoes",
    span: "",
  },
  {
    name: "Versões Retrô",
    sub: "Clássicas",
    image: "/cat-retro.png",
    href: "#retro",
    span: "",
  },
  {
    name: "Corta-Ventos & Agasalhos",
    sub: "Treino e passeio",
    image: "/cat-agasalhos.png",
    href: "#agasalhos",
    span: "lg:col-span-2",
  },
]

export function Categories() {
  return (
    <section id="europeus" className="bg-background py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-balance font-heading text-3xl font-black uppercase italic tracking-tighter text-foreground sm:text-4xl">
              Explore o catálogo
            </h2>
            <p className="mt-2 max-w-md text-pretty text-muted-foreground">
              Organização estilo Yupoo: encontre seu manto por categoria.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <motion.a
              key={cat.name}
              href={cat.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted sm:aspect-[4/3] ${cat.span}`}
            >
              <img
                src={cat.image || "/placeholder.svg"}
                alt={`Categoria ${cat.name}`}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                    {cat.sub}
                  </p>
                  <span className="font-heading text-xl font-black uppercase italic tracking-tight text-foreground sm:text-2xl">
                    {cat.name}
                  </span>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
