import { Plus } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import type { Product } from '../types'
import { formatPrice } from '../utils'

type ProductCardProps = {
  product: Product
  badge?: string
  quantity?: number
}

export default function ProductCard({ product, badge, quantity }: ProductCardProps) {
  return (
    <article className="relative">
      <div className="relative flex aspect-[2/3] items-center justify-center rounded-lg bg-[#D4E0E6] p-10">
        {badge ? (
          <span className="absolute left-3 top-3 flex h-24 w-24 items-center justify-center rounded-full bg-[#C6D66B] px-3 text-center text-lg leading-tight">
            {badge}
          </span>
        ) : null}
        <button type="button" aria-label="Agregar al carrito" className="absolute right-4 top-4 z-10">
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
