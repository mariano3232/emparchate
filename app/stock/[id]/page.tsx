'use client'
import { Plus, Star } from 'lucide-react'
import { use, useEffect, useState } from 'react'
import ProductCard from '../../components/ProductCard'
import { getProduct, getProducts } from '../../woocommerce'
import type { Product } from '../../types'
import { formatPrice } from '../../utils'
import { useCart } from '@/app/components/CartProvider'

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, '').trim()
}

function amount(value: string | number) {
  const number = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(number)) return ''
  return `$ ${number.toLocaleString('es-AR', { maximumFractionDigits: 0 })}`
}

const sections = ['Descripción del producto', 'Modo de uso', '¿Que incluye?', 'Composición']

export default function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [product, setProduct] = useState<Product | null>(null)
  const [related, setRelated] = useState<Product[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [imageIndex, setImageIndex] = useState(0)
  const [pack, setPack] = useState<'x1' | 'x2' | 'x3'>('x1')
  const [openSection, setOpenSection] = useState(0)

  const [adding, setAdding] = useState(false)
  const { add } = useCart()

  async function addToCart() {
    if (adding || !product) return
    setAdding(true)
    try {
      await add(product.id)
    } finally {
      setAdding(false)
    }
  }

  useEffect(() => {
    setStatus('loading')
    setImageIndex(0)
    getProduct(id)
      .then((res: Product) => {
        setProduct(res)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))

    getProducts()
      .then((res: Product[]) => {
        setRelated(res.filter((item) => String(item.id) !== id).slice(0, 8))
      })
      .catch(() => setRelated([]))
  }, [id])

  if (status === 'loading') {
    return <main className="mx-10 mt-16 mb-24 text-lg">Cargando...</main>
  }

  if (status === 'error' || !product) {
    return <main className="mx-10 mt-16 mb-24 text-lg">No encontramos este producto.</main>
  }

  const images = (product.images ?? []).filter((image) => image.src)
  const description = stripHtml(product.short_description || product.description || '')
  const category = product.categories?.[0]?.name
  const unit = Number(product.price)
  const regular = Number(product.regular_price)
  const unitPrice = Number.isFinite(unit) ? unit : 0
  const compareUnit = Number.isFinite(regular) && regular > unitPrice ? regular : undefined

  const packs = [
    {
      id: 'x1' as const,
      label: 'X1',
      detail: 'Envio gratis, hasta 3 cuotas sin interes',
      price: amount(unitPrice),
      compare: compareUnit ? amount(compareUnit) : '',
      badge: '',
    },
    {
      id: 'x2' as const,
      label: 'X2',
      detail: 'Compra 1, lleva 2. 3 cuotas sin interes',
      price: amount(unitPrice),
      compare: amount(unitPrice * 2),
      badge: '50% OFF',
    },
    {
      id: 'x3' as const,
      label: 'X3',
      detail: 'Compra 1, lleva 3. 3 cuotas sin interes',
      price: amount(Math.round(unitPrice * 3 * 0.41)),
      compare: amount(unitPrice * 3),
      badge: '59% OFF',
    },
  ]

  const kits = [
    { name: 'Kit Antiacné', image: images[1]?.src || images[0]?.src, price: unitPrice, compare: compareUnit },
    { name: 'Kit Skincare', image: images[2]?.src || images[0]?.src, price: unitPrice, compare: compareUnit },
  ]

  return (
    <main className="text-[#30231F]">
      <section className="mx-auto grid max-w-[1873px] gap-10 px-6 pt-10 lg:grid-cols-[minmax(0,778fr)_minmax(320px,693fr)] lg:gap-24 lg:px-[7.5%] lg:pt-16">
        <div>
          <div className="flex aspect-[1] items-center justify-center bg-[#D4E0E6] p-10 border border-[#30231F] rounded">
            {images[imageIndex]?.src ? (
              <img
                src={images[imageIndex].src}
                alt={product.name}
                className="max-h-[70%] w-full object-contain "
              />
            ) : null}
          </div>
          {images.length > 1 ? (
            <div className="mt-4 flex gap-3">
              {images.slice(0, 4).map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setImageIndex(index)}
                  className={`flex h-16 w-16 items-center justify-center bg-[#D4E0E6] p-1 ${imageIndex === index ? 'outline outline-[#30231F]' : ''}`}
                >
                  <img src={image.src} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="min-w-0">
          {product.description ? <p className="text-2xl tracking-tight">{stripHtml(product.description)}</p> : null}
          <h1 className="mt-1 text-5xl leading-none font-normal tracking-tight uppercase">
            {product.name}
          </h1>

          <div className="mt-6 border-t border-[#30231F]" />
          <div className="mt-4 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={24} strokeWidth={0} className="fill-[#C6D66B]" />
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-6">
            {packs.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setPack(option.id)}
                className={`relative flex items-center gap-4 px-6 py-5 text-left md:px-8 border border-[#30231F] rounded`}
              >
                <span className="w-16 shrink-0 text-5xl tracking-tight md:w-24 md:text-6xl">{option.label}</span>
                <span className="max-w-[240px] flex-1 text-base leading-snug md:text-lg">{option.detail}</span>
                <span className="shrink-0 text-right">
                  <span className="block text-3xl tracking-tight md:text-4xl">{option.price}</span>
                  {option.compare ? (
                    <span className="mt-1 block text-sm line-through opacity-70">{option.compare}</span>
                  ) : null}
                </span>
           
              </button>
            ))}
          </div>

          <div className="mt-8 border-t border-[#30231F]" />
          <h2 className="mt-4 text-3xl tracking-tight md:text-4xl">Arma tu kit</h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {kits.map((kit) => (
              <article key={kit.name} className="relative min-h-4 p-4 border rounded-xl">
                <button type="button" aria-label={`Agregar ${kit.name}`} className="absolute top-3 right-3">
                  <Plus size={28} strokeWidth={1.5} />
                </button>
                <p className="pr-8 text-2xl tracking-tight">{kit.name}</p>
                <div className="mt-3 flex items-end justify-between gap-3">
                  {kit.image ? (
                    <img src={kit.image} alt="" className="h-16 w-16 object-contain" />
                  ) : (
                    <span />
                  )}
                  <p className="text-right">
                    <span className="block text-2xl">{amount(kit.price)}</span>
                    {kit.compare ? (
                      <span className="block text-sm line-through opacity-70">{amount(kit.compare)}</span>
                    ) : null}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <button onClick={()=>addToCart()} type="button" className="mt-8 flex h-20 w-full items-center justify-center bg-[#C6D66B] cursor-pointer">
            <img src="/icons/Cart.png" alt="Agregar al carrito" className="h-10 w-10" />
          </button>

          <div className="mt-10">
            {sections.map((title, index) => {
              const open = openSection === index
              return (
                <div key={title} className="border-t border-[#30231F]">
                  <button
                    type="button"
                    onClick={() => setOpenSection(open ? -1 : index)}
                    className="flex w-full items-center gap-3 py-4 text-left text-2xl tracking-tight"
                  >
                    <span className="text-3xl leading-none">{open ? '–' : '+'}</span>
                    {title}
                  </button>
                  {open && index === 0 && description ? (
                    <p className="pb-6 pl-8 text-lg leading-snug">{description}</p>
                  ) : null}
                </div>
              )
            })}
            <div className="border-t border-[#30231F]" />
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mx-auto max-w-[1873px] px-6 pt-16 pb-20 lg:px-[7.5%]">
          <h2 className="text-5xl font-normal tracking-tight md:text-6xl">Agregar productos</h2>
          <div className="mt-8 flex gap-6 overflow-x-auto pb-4">
            {related.map((item) => (
              <div key={item.id} className="w-[280px] shrink-0 md:w-[340px]">
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  )
}
