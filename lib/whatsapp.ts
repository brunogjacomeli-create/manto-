import type { CartItem } from "@/context/cart-context"

// ============================================================
// TROQUE PELO SEU NÚMERO (com DDI + DDD, somente dígitos)
// Ex.: Brasil + 11 + 99999-8888  ->  "5511999998888"
// ============================================================
export const WHATSAPP_NUMBER = "5511999999999"

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

/**
 * Monta o link wa.me dinâmico com a mensagem pré-formatada do pedido.
 */
export function buildWhatsAppOrderUrl(items: CartItem[], total: number) {
  const lines = items
    .map((i) => {
      const size = i.size ? ` (Tam ${i.size})` : ""
      return `${i.quantity}x ${i.name}${size} - ${formatBRL(i.price * i.quantity)}`
    })
    .join(" | ")

  const message =
    `Olá, MANTO F.C.! Quero encomendar os seguintes itens: ` +
    `${lines}. Total: ${formatBRL(total)}. ` +
    `Como faço para prosseguir com o pagamento?`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
