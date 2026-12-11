'use client'

import { useEffect, useState } from 'react'
import { showToast } from 'nextjs-toast-notify'
import { getProducts } from '../woocommerce'
import type { Product } from '../types'
import { useCart } from './CartProvider'
import { useTest } from './TestProvider'

const concerns = [
  'Un granito',
  'Una marca post acné',
  'Me salió un herpes',
  'Tengo un dolor en el cuerpo',
  'Me salió un orzuelo',
]

const recommendations = [
  {
    name: 'SmartMed x36',
    image: '/images/test/smartmed.png',
    width: 40,
    height: 49,
    price: '18000',
    regularPrice: '23000',
    hints: ['smartmed', 'smart med'],
  },
  {
    name: 'Acculip x24',
    image: '/images/test/acculip.png',
    width: 68,
    height: 46,
    price: '18000',
    regularPrice: '23000',
    hints: ['acculip', 'lisfar'],
  },
]

function money(value: string) {
  return `$${Number(value).toLocaleString('es-AR', { maximumFractionDigits: 0 })}`
}

export default function TestMenu() {
  const { testOpen, closeTest } = useTest()
  const { add } = useCart()
  const [step, setStep] = useState<1 | 2>(1)
  const [selected, setSelected] = useState<string | null>(null)
  const [catalog, setCatalog] = useState<Product[]>([])
  const [adding, setAdding] = useState<string | null>(null)

  useEffect(() => {
    if (!testOpen) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') closeTest()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [testOpen, closeTest])

  useEffect(() => {
    if (!testOpen || step !== 2 || catalog.length > 0) return
    getProducts().then((products: Product[]) => setCatalog(products)).catch(() => {})
  }, [testOpen, step, catalog.length])

  function close() {
    closeTest()
    setStep(1)
  }

  function goNext() {
    if (!selected) return
    setStep(2)
  }

  function goBack() {
    if (step === 2) {
      setStep(1)
      return
    }
    close()
  }

  async function addRecommendation(item: (typeof recommendations)[number]) {
    const match = catalog.find((product) =>
      item.hints.some((hint) => product.name.toLowerCase().includes(hint)),
    )
    if (!match) {
      showToast.error('Este producto todavía no está en el catálogo.', {
        duration: 3000,
        position: 'top-right',
      })
      return
    }
    setAdding(item.name)
    try {
      await add(match.id)
      showToast.success(`${match.name} añadido al carrito`, {
        duration: 3000,
        position: 'top-right',
      })
    } finally {
      setAdding(null)
    }
  }

  return (
    <div className={`fixed inset-0 z-50 ${testOpen ? '' : 'pointer-events-none'}`}>
      <button
        type="button"
        aria-label="Cerrar test"
        onClick={close}
        className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${testOpen ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Test de parches"
        className={`absolute top-0 right-0 flex h-full w-full max-w-[360px] flex-col bg-[#F5F3ED] text-[#322521] transition-transform duration-300 ${testOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-end gap-3 px-5 pt-4">
          <p className="text-sm leading-none tracking-[-0.04em]">{step} de 2</p>
          <button type="button" onClick={close} aria-label="Cerrar" className="text-2xl leading-none">
            <span className="inline-block rotate-45">+</span>
          </button>
        </div>
        <div className="mx-5 mt-3 border-t border-[#322521]" />

        <div className="px-5 pt-5">
          <h2 className="text-2xl leading-tight font-normal tracking-[-0.04em]">
            {step === 1 ? (
              <>
                ¿Qué necesitas
                <br />
                empachar?
              </>
            ) : (
              <>
                ¿Qué preferís
                <br />
                llevar?
              </>
            )}
          </h2>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5">
          {step === 1 ? (
            <div className="flex min-h-full flex-col justify-center gap-2 py-4">
              {concerns.map((concern) => (
                <button
                  key={concern}
                  type="button"
                  onClick={() => setSelected(concern)}
                  className={`rounded-md border border-[#322521] px-4 py-3 text-left text-base leading-none tracking-[-0.04em] ${selected === concern ? 'bg-[#C6D66B]' : 'bg-transparent'}`}
                >
                  {concern}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3 py-4">
              {recommendations.map((item) => (
                <article key={item.name} className="flex flex-col justify-between gap-3 rounded-lg border border-[#322521] px-3 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl leading-none tracking-[-0.04em]">{item.name}</h3>
                    <button
                      type="button"
                      aria-label={`Agregar ${item.name}`}
                      disabled={adding === item.name}
                      onClick={() => addRecommendation(item)}
                      className="text-2xl leading-none disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-end justify-between">
                    <img
                      src={item.image}
                      alt=""
                      width={item.width}
                      height={item.height}
                      className="object-contain"
                      style={{ width: item.width, height: item.height }}
                    />
                    <div className="text-right">
                      <p className="text-lg leading-none tracking-[-0.04em]">{money(item.price)}</p>
                      <p className="mt-1 text-sm leading-none tracking-[-0.04em] text-[#322521]/80 line-through">{money(item.regularPrice)}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mx-5 shrink-0 border-t border-[#322521]" />
        <div className="flex shrink-0 items-center justify-between px-5 pt-4 pb-5">
          <button type="button" onClick={goBack} className="text-lg leading-none tracking-[-0.04em]">
            volver
          </button>
          {step === 1 ? (
            <button
              type="button"
              onClick={goNext}
              disabled={!selected}
              className="text-lg leading-none tracking-[-0.04em] disabled:opacity-40"
            >
              siguiente
            </button>
          ) : null}
        </div>
      </aside>
    </div>
  )
}
