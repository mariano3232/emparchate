'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { AUTH_EVENT, addCartItem, getCart, removeCartItem, updateCartItem } from '../services'

export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  total: number
  image?: string
}

type CocartItem = {
  item_key: string
  name: string
  price: string
  quantity: { value: number }
  featured_image?: string
}

type CartContextValue = {
  items: CartItem[]
  units: number
  error: string
  busy: boolean
  cartOpen: boolean
  openCart: () => void
  closeCart: () => void
  add: (productId: string | number) => Promise<void>
  changeQuantity: (id: string, next: number) => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

function mapCart(cart: { items?: CocartItem[] | Record<string, CocartItem>; currency?: { currency_minor_unit?: number } } | null) {
  if (!cart?.items) return []
  const list = Array.isArray(cart.items) ? cart.items : Object.values(cart.items)
  const factor = 10 ** Number(cart.currency?.currency_minor_unit ?? 2)
  return list.map((item) => ({
    id: item.item_key,
    name: item.name,
    price: Number(item.price) / factor,
    quantity: item.quantity.value,
    total: (Number(item.price) * item.quantity.value) / factor,
    image: item.featured_image,
  }))
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart debe usarse dentro de CartProvider')
  return cart
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')
  const pending = useRef(false)
  const itemsRef = useRef(items)
  const toastTimer = useRef<number | null>(null)
  itemsRef.current = items

  function showToast(message: string) {
    setToast(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 3000)
  }

  useEffect(() => {
    function load() {
      getCart()
        .then((cart) => setItems(mapCart(cart)))
        .catch(() => setItems([]))
    }
    load()
    window.addEventListener(AUTH_EVENT, load)
    return () => {
      window.removeEventListener(AUTH_EVENT, load)
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  async function add(productId: string | number) {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    try {
      const cart = await addCartItem(productId)
      if (!cart) {
        showToast('Iniciá sesión para agregar al carrito.')
        return
      }
      setItems(mapCart(cart))
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo agregar al carrito.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }

  async function changeQuantity(id: string, next: number) {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    setError('')
    const previous = itemsRef.current
    setItems(
      next <= 0
        ? previous.filter((item) => item.id !== id)
        : previous.map((item) => (item.id === id ? { ...item, quantity: next, total: item.price * next } : item)),
    )
    try {
      const cart = next <= 0 ? await removeCartItem(id) : await updateCartItem(id, next)
      if (!cart) {
        setItems(previous)
        setError('Iniciá sesión para modificar el carrito.')
        return
      }
      setItems(mapCart(cart))
    } catch (err) {
      setItems(previous)
      setError(err instanceof Error ? err.message : 'No se pudo actualizar el carrito.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }

  const units = items.reduce((sum, item) => sum + item.quantity, 0)
  const value = {
    items,
    units,
    error,
    busy,
    cartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    add,
    changeQuantity,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast ? (
        <p
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-md bg-[#322521] px-4 py-3 text-sm text-[#F5F3ED]"
        >
          {toast}
        </p>
      ) : null}
    </CartContext.Provider>
  )
}
