"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react"
import { useCart } from "@/context/cart-context"

const NAV_LINKS = [
  { label: "Clubes Europeus", href: "#europeus" },
  { label: "Brasileirão", href: "#brasileirao" },
  { label: "Seleções", href: "#selecoes" },
  { label: "Retrô", href: "#retro" },
  { label: "Agasalhos", href: "#agasalhos" },
]

function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#" className={`select-none ${className}`} aria-label="MANTO F.C.">
      <span className="font-heading text-2xl font-black italic uppercase tracking-tighter text-foreground">
        Manto
        <span className="text-brand"> F.C.</span>
      </span>
    </a>
  )
}

export function Header() {
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40">
      {/* Barra de aviso superior */}
      <div className="bg-brand text-brand-foreground">
        <p className="mx-auto max-w-7xl px-4 py-2 text-center text-xs font-bold uppercase tracking-wider">
          Catálogo sob encomenda · Envio internacional · Pague via Pix ou Cartão
        </p>
      </div>

      <div
        className={`border-b transition-colors duration-300 ${
          scrolled
            ? "border-border bg-background/85 backdrop-blur-md"
            : "border-transparent bg-background"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20">
          {/* Esquerda: menu mobile + logo */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted md:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Logo />
          </div>

          {/* Centro: navegação desktop */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-semibold uppercase tracking-wide text-foreground/80 transition-colors hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-brand after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Direita: busca + ícones */}
          <div className="flex items-center gap-1 md:gap-2">
            <div className="hidden items-center rounded-full border border-border bg-muted/60 px-3 py-2 md:flex lg:w-56">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                type="search"
                placeholder="Buscar mantos..."
                className="ml-2 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted md:hidden"
              aria-label="Buscar"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="hidden h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted sm:inline-flex"
              aria-label="Favoritos"
            >
              <Heart className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="hidden h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted sm:inline-flex"
              aria-label="Minha conta"
            >
              <User className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
              aria-label={`Carrinho com ${count} ${count === 1 ? "item" : "itens"}`}
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute right-1 top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold leading-none text-brand-foreground">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile (drawer lateral) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
              className="fixed left-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col bg-card p-5 md:hidden"
              role="dialog"
              aria-label="Menu de navegação"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
                  aria-label="Fechar menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex items-center rounded-full border border-border bg-muted/60 px-3 py-2.5">
                <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Buscar mantos..."
                  className="ml-2 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>

              <nav className="mt-6 flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-border py-3.5 text-base font-semibold uppercase tracking-wide text-foreground transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="mt-auto flex gap-3 pt-6">
                <a
                  href="#"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border py-2.5 text-sm font-medium text-foreground"
                >
                  <User className="h-4 w-4" /> Conta
                </a>
                <a
                  href="#"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border py-2.5 text-sm font-medium text-foreground"
                >
                  <Heart className="h-4 w-4" /> Favoritos
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
