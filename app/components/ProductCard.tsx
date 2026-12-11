'use client'

import { Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import type { Product } from '../types'
import { formatPrice } from '../utils'
import { useCart } from './CartProvider'
import { showToast } from 'nextjs-toast-notify'

type ProductCardProps = {
  product: Product
  badge?: string
  quantity?: number
}

export default function ProductCard({ product, badge, quantity }: ProductCardProps) {
  const [adding, setAdding] = useState(false)
  const { add, openCart } = useCart()

  async function addToCart() {
    if (adding) return
    setAdding(true)
    try {
      await add(product.id)
    } finally {
      showToast.success( product?.name + " añadido al carrito", {
        duration: 4000, // 4 seconds
        position: "top-right",
        transition: "bounceIn",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
        sound: true,
        progress: true
      });
      const toasts = document.querySelectorAll('.toast-nextjs')
      const toast = toasts[toasts.length - 1]
      if (toast instanceof HTMLElement) {
        toast.style.cursor = 'pointer'
        toast.addEventListener('click', (event) => {
          if ((event.target as HTMLElement).closest('.close-toast')) return
          openCart()
        })
      }
      setAdding(false)
    }
  }

  return (
    <article className="relative">
      <div className="relative flex aspect-[2/3] items-center justify-center rounded-lg bg-[#D4E0E6] p-10">
        {badge ? (
          <span className="absolute left-3 top-3 flex h-24 w-24 items-center justify-center rounded-full bg-[#C6D66B] px-3 text-center text-lg leading-tight">
            {badge}
          </span>
        ) : null}
        <button
          type="button"
          aria-label="Agregar al carrito"
          disabled={adding}
          onClick={addToCart}
          className="absolute right-4 top-4 z-20 disabled:opacity-50 hover:bg-[#C6D66B] transition cursor-pointer p-2 rounded-xl"
        >
          <Plus size={28} strokeWidth={1.5} />
        </button>
        {product.images?.[0]?.src ? (
          <img
            src={product.images[0].src}
            alt={product.name}
            className="h-full w-full max-h-[70%] object-contain"
          />
        ) : null}
      </div>
      <div className="mt-3 flex items-baseline justify-between text-2xl tracking-tight">
        <p>{product.name}</p>
        {quantity ? <p>x{quantity}</p> : null}
      </div>
      <p className="text-2xl">{formatPrice(product.price)}</p>
      <Link href={`/stock/${product.id}`} aria-label={product.name} className="absolute inset-0" />
    </article>
  )
}
