'use client'

import { useEffect, useState } from 'react'

type FilterOption = {
  id: string
  name: string
  count?: string
}

const brands: FilterOption[] = [
  { id: 'brand-1', name: 'Lilbear', count: '20' },
  { id: 'brand-2', name: 'Lilbear', count: '20' },
  { id: 'brand-3', name: 'Lilbear', count: '20' },
  { id: 'brand-4', name: 'Lilbear', count: '20' },
  { id: 'brand-5', name: 'Lilbear', count: '20' },
  { id: 'brand-6', name: 'Lilbear', count: '20' },
  { id: 'brand-7', name: 'Lilbear', count: '20' },
  { id: 'brand-8', name: 'Lilbear', count: '20' },
]

const types: FilterOption[] = [
  { id: 'acne', name: 'Acné' },
  { id: 'rostro', name: 'Rostro' },
  { id: 'labios', name: 'Labios' },
  { id: 'corporales', name: 'Corporales' },
  { id: 'oculares', name: 'Oculares' },
  { id: 'plantares', name: 'Plantares' },
]

const PRICE_MIN = 0
const PRICE_MAX = 50000

function formatAmount(value: number) {
  return value.toLocaleString('es-AR', { maximumFractionDigits: 0 })
}

function parseAmount(value: string) {
  const digits = value.replace(/\D/g, '')
  if (!digits) return 0
  return Math.min(PRICE_MAX, Number(digits))
}

function Option({
  name,
  count,
  selected,
  onToggle,
}: FilterOption & { selected: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} className="flex items-center gap-2 text-left">
      <img
        src={selected ? '/icons/filters/radio-on.svg' : '/icons/filters/radio-off.svg'}
        alt=""
        width={18}
        height={18}
      />
      <span className="text-sm tracking-[-0.04em]">
        {name}
        {count ? (
          <sup className="ml-0.5 text-[9px] font-normal tracking-normal text-[#322521]/80">{count}</sup>
        ) : null}
      </span>
    </button>
  )
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-base tracking-[-0.04em]">{children}</h3>
      <span className="text-lg leading-none">+</span>
    </div>
  )
}

function PriceField({
  value,
  label,
  onChange,
}: {
  value: number
  label: string
  onChange: (value: number) => void
}) {
  return (
    <label className="flex h-8 w-[112px] items-center justify-between rounded-md border border-[#322521] px-2 text-sm">
      <input
        value={formatAmount(value)}
        onChange={(event) => onChange(parseAmount(event.target.value))}
        inputMode="numeric"
        aria-label={label}
        className="w-14 bg-transparent outline-none"
      />
      <span className="text-xs text-[#322521]/80">{label}</span>
    </label>
  )
}

export default function FilterMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>(['brand-1', 'brand-6'])
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['acne'])
  const [minPrice, setMinPrice] = useState(5000)
  const [maxPrice, setMaxPrice] = useState(20000)

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  function toggle(current: string[], id: string, update: (next: string[]) => void) {
    update(current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const selectedCount = selectedBrands.length + selectedTypes.length
  const minPercent = (minPrice / PRICE_MAX) * 100
  const maxPercent = (maxPrice / PRICE_MAX) * 100

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <button
        type="button"
        aria-label="Cerrar filtros"
        onClick={onClose}
        className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Filtro"
        className={`absolute top-0 right-0 h-full w-full max-w-[340px] overflow-y-auto bg-[#F5F3ED] px-5 pt-4 pb-8 text-[#322521] transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl leading-none tracking-[-0.04em]">Filtro</h2>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#C6D66B] px-2 py-0.5 text-xs tracking-[-0.04em]">
              {selectedCount} select
            </span>
            <button type="button" onClick={onClose} aria-label="Cerrar" className="text-2xl leading-none">
              <span className="inline-block rotate-45">+</span>
            </button>
          </div>
        </div>

        <div className="mt-3 border-t border-[#322521]" />

        <div className="mt-3">
          <SectionTitle>Marca</SectionTitle>
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5">
            {brands.map((brand) => (
              <Option
                key={brand.id}
                {...brand}
                selected={selectedBrands.includes(brand.id)}
                onToggle={() => toggle(selectedBrands, brand.id, setSelectedBrands)}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 border-t border-[#322521] pt-3">
          <SectionTitle>Precio</SectionTitle>
          <div className="mt-3 flex items-center gap-2">
            <PriceField
              value={minPrice}
              label="min"
              onChange={(value) => setMinPrice(Math.min(value, maxPrice))}
            />
            <span>-</span>
            <PriceField
              value={maxPrice}
              label="max"
              onChange={(value) => setMaxPrice(Math.max(value, minPrice))}
            />
          </div>
          <div className="relative mt-4 h-6">
            <div className="absolute top-1/2 right-2 left-2 h-px -translate-y-1/2 bg-[#8C8C8C]" />
            <div
              className="absolute top-1/2 h-px -translate-y-1/2 bg-[#322521]"
              style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
            />
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              value={minPrice}
              aria-label="Precio mínimo"
              onChange={(event) => setMinPrice(Math.min(Number(event.target.value), maxPrice))}
              className="price-range"
            />
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              value={maxPrice}
              aria-label="Precio máximo"
              onChange={(event) => setMaxPrice(Math.max(Number(event.target.value), minPrice))}
              className="price-range"
            />
          </div>
        </div>

        <div className="mt-4 border-t border-[#322521] pt-3">
          <SectionTitle>Tipo</SectionTitle>
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5">
            {types.map((type) => (
              <Option
                key={type.id}
                {...type}
                selected={selectedTypes.includes(type.id)}
                onToggle={() => toggle(selectedTypes, type.id, setSelectedTypes)}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 border-t border-[#322521]" />
      </aside>
      <style>{`
        .price-range {
          position: absolute;
          inset: 0;
          width: 100%;
          margin: 0;
          appearance: none;
          background: transparent;
          pointer-events: none;
        }
        .price-range::-webkit-slider-thumb {
          appearance: none;
          pointer-events: auto;
          width: 16px;
          height: 16px;
          border-radius: 999px;
          background: #F5F3ED;
          border: 2px solid #322521;
          cursor: pointer;
        }
        .price-range::-moz-range-thumb {
          pointer-events: auto;
          width: 16px;
          height: 16px;
          border-radius: 999px;
          background: #F5F3ED;
          border: 2px solid #322521;
          cursor: pointer;
        }
      `}</style>
    </div>
  )
}
