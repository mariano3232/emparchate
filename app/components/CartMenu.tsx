'use client'

import { useEffect, useState } from 'react'
import { formatPrice } from '../utils'

type CartItem = {
  id: string
  pack: string
  name: string
  price: number
  compare: number
  quantity: number
}

const initialItems: CartItem[] = [
  { id: 'kit', pack: 'X1', name: 'Kit Skincare', price: 18000, compare: 23000, quantity: 1 },
  { id: 'lilbear', pack: 'X2', name: 'Lilbear -Acne patch', price: 18000, compare: 23000, quantity: 1 },
]

const FREE_SHIPPING = 41000
const SHIPPING = 15000

export default function CartMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [items, setItems] = useState(initialItems)

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const units = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING
  const tax = Math.round((subtotal + shipping) * 0.21)
  const total = subtotal + shipping + tax
  const remaining = Math.max(0, FREE_SHIPPING - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100)

  function changeQuantity(id: string, next: number) {
    setItems((current) =>
      next <= 0 ? current.filter((item) => item.id !== id) : current.map((item) => (item.id === id ? { ...item, quantity: next } : item)),
    )
  }

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <button
        type="button"
        aria-label="Cerrar carrito"
        onClick={onClose}
        className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrito"
        className={`absolute top-0 right-0 flex h-full w-full max-w-[360px] flex-col bg-[#F5F3ED] text-[#322521] transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between gap-3 px-5 pt-4">
          <h2 className="text-xl leading-none tracking-[-0.04em]">Carrito</h2>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#C6D66B] px-2 py-0.5 text-xs tracking-[-0.04em]">{units} unid</span>
            <button type="button" onClick={onClose} aria-label="Cerrar" className="text-2xl leading-none">
              <span className="inline-block rotate-45">+</span>
            </button>
          </div>
        </div>
        <div className="mx-5 mt-3 border-t border-[#322521]" />

        <div className="flex-1 overflow-y-auto px-5 pt-4 pb-6">
          {items.length === 0 ? (
            <p className="text-sm">El carrito está vacío.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <article key={item.id} className="relative rounded-lg border p-3">
                  <button
                    type="button"
                    aria-label={`Quitar ${item.name}`}
                    onClick={() => changeQuantity(item.id, 0)}
                    className="absolute top-2 right-2 text-xl leading-none"
                  >
                    <span className="inline-block rotate-45">+</span>
                  </button>
                  <div className="flex items-start justify-between gap-3 pr-6">
                    <div>
                      <p className="text-6xl leading-none tracking-[-0.04em]">X{item.quantity}</p>
                      <p className="mt-2 text-sm tracking-[-0.04em]">{item.name}</p>
                    </div>
                    <div className="pt-6 text-right">
                      <p className="text-lg leading-none">{formatPrice(String(item.price))}</p>
                      <p className="mt-1 text-xs line-through opacity-70">{formatPrice(String(item.compare))}</p>
                    </div>
                  </div>
                  <div className="mt-3 ml-auto flex h-7 w-[60px] items-center justify-between rounded-md border border-[#322521] px-2 text-sm">
                    <button type="button" aria-label="Restar" onClick={() => changeQuantity(item.id, item.quantity - 1)}>
                      -
                    </button>
                    {/* <span className="border-x border-[#322521] px-2">{item.quantity}</span> */}
                    <button type="button" aria-label="Sumar" onClick={() => changeQuantity(item.id, item.quantity + 1)}>
                      +
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {items.length > 0 ? (
            <div className="mt-5">
              <p className="text-sm tracking-[-0.04em]">
                {remaining > 0 ? `faltan (${formatPrice(String(remaining))}) para envío gratis` : 'envío gratis'}
              </p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#322521]/20">
                <div className="h-full rounded-full bg-[#C6D66B]" style={{ width: `${progress}%` }} />
              </div>

              <div className="mt-4 flex flex-col gap-1 text-sm">
                <div className="flex justify-between">
                  <span>Productos</span>
                  <span>{formatPrice(String(subtotal))}</span>
                </div>
                <div className="flex justify-between">
                  <span>Envío</span>
                  <span>{formatPrice(String(shipping))}</span>
                </div>
                <div className="flex justify-between">
                  <span>Iva</span>
                  <span>{formatPrice(String(tax))}</span>
                </div>
              </div>
              <div className="mt-3 border-t border-[#322521] pt-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-base">Total</span>
                  <span className="text-lg">{formatPrice(String(total))}</span>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="px-5 pb-5">
          <button type="button" className="flex h-14 w-full items-center justify-center rounded-md bg-[#C6D66B]">
            <img src="/icons/Cart.png" alt="Finalizar compra" className="h-7 w-7" />
          </button>
        </div>
      </aside>
    </div>
  )
}
