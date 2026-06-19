"use client"

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react"

export type CartItem = {
  id: string
  name: string
  price: number
  image: string
  size?: string
  quantity: number
}

type CartState = {
  items: CartItem[]
}

type CartAction =
  | { type: "ADD"; item: Omit<CartItem, "quantity">; quantity?: number }
  | { type: "REMOVE"; id: string }
  | { type: "UPDATE_QTY"; id: string; quantity: number }
  | { type: "CLEAR" }

// Itens iguais com tamanhos diferentes são tratados como linhas distintas.
const lineKey = (id: string, size?: string) => `${id}__${size ?? ""}`

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const key = lineKey(action.item.id, action.item.size)
      const existing = state.items.find(
        (i) => lineKey(i.id, i.size) === key,
      )
      if (existing) {
        return {
          items: state.items.map((i) =>
            lineKey(i.id, i.size) === key
              ? { ...i, quantity: i.quantity + (action.quantity ?? 1) }
              : i,
          ),
        }
      }
      return {
        items: [
          ...state.items,
          { ...action.item, quantity: action.quantity ?? 1 },
        ],
      }
    }
    case "REMOVE":
      return { items: state.items.filter((i) => lineKey(i.id, i.size) !== action.id) }
    case "UPDATE_QTY":
      return {
        items: state.items.map((i) =>
          lineKey(i.id, i.size) === action.id
            ? { ...i, quantity: Math.max(1, action.quantity) }
            : i,
        ),
      }
    case "CLEAR":
      return { items: [] }
    default:
      return state
  }
}

type CartContextValue = {
  items: CartItem[]
  count: number
  total: number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void
  removeItem: (lineId: string) => void
  updateQuantity: (lineId: string, quantity: number) => void
  clear: () => void
  getLineId: (id: string, size?: string) => string
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  const [isOpen, setIsOpen] = useState(false)

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((acc, i) => acc + i.quantity, 0)
    const total = state.items.reduce((acc, i) => acc + i.price * i.quantity, 0)
    return {
      items: state.items,
      count,
      total,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (item, quantity) => dispatch({ type: "ADD", item, quantity }),
      removeItem: (lineId) => dispatch({ type: "REMOVE", id: lineId }),
      updateQuantity: (lineId, quantity) =>
        dispatch({ type: "UPDATE_QTY", id: lineId, quantity }),
      clear: () => dispatch({ type: "CLEAR" }),
      getLineId: lineKey,
    }
  }, [state.items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider")
  return ctx
}
