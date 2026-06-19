"use client"

import { motion } from "framer-motion"
import { ArrowRight, ShieldCheck, Star } from "lucide-react"

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:py-20 lg:py-24">
        {/* Conteúdo */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="order-2 md:order-1"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand"
          >
            <Star className="h-3.5 w-3.5 fill-brand text-brand" />
            Temporada 24/25 disponível
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-5 text-balance font-heading text-5xl font-black uppercase italic leading-[0.95] tracking-tighter text-foreground sm:text-6xl lg:text-7xl"
          >
            Vista o seu
            <span className="text-brand"> manto</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
          >
            Camisas de futebol premium dos maiores clubes do mundo. Clubes
            europeus, Brasileirão, seleções e versões retrô — qualidade de
            colecionador, sob encomenda.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#produtos"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-brand-foreground transition-transform hover:scale-[1.02] active:scale-[0.99]"
            >
              Ver catálogo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#retro"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 bg-background px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-muted"
            >
              Versões retrô
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand" />
              Qualidade premium garantida
            </span>
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 fill-brand text-brand" />
              4.9/5 · +8 mil torcedores
            </span>
          </motion.div>
        </motion.div>

        {/* Imagem */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative order-1 md:order-2"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-muted">
            <img
              src="/manto-hero.png"
              alt="Camisas de futebol premium da MANTO F.C."
              className="h-full w-full object-cover"
            />
          </div>

          {/* Card flutuante */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-sm backdrop-blur-md sm:left-6"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-card bg-brand/30"
                />
              ))}
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-foreground">+8.000</p>
              <p className="text-xs text-muted-foreground">torcedores vestidos</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
