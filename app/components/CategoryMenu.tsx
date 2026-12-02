'use client'

import { useEffect, useState } from 'react'

const categories = [
  { id: 'new-in', name: 'New in' },
  { id: 'mejor-puntuado', name: 'Mejor puntuado' },
  { id: 'menor-precio', name: 'Menor precio' },
  { id: 'mayor-precio', name: 'Mayor precio' },
]

export default function CategoryMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [selected, setSelected] = useState('new-in')

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <button
        type="button"
        aria-label="Cerrar categorías"
        onClick={onClose}
        className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Categoría"
        className={`absolute top-0 right-0 h-full w-full max-w-[340px] overflow-y-auto bg-[#F5F3ED] px-5 pt-4 pb-8 text-[#322521] transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl leading-none tracking-[-0.04em]">Categoría</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="text-2xl leading-none">
            <span className="inline-block rotate-45">+</span>
          </button>
        </div>

        <div className="mt-3 border-t border-[#322521]" />

        <div className="mt-4 flex flex-col gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelected(category.id)}
              className="flex items-center gap-2 text-left text-sm tracking-[-0.04em]"
            >
              <img
                src={selected === category.id ? '/icons/filters/radio-on.svg' : '/icons/filters/radio-off.svg'}
                alt=""
                width={18}
                height={18}
              />
              {category.name}
            </button>
          ))}
        </div>
      </aside>
    </div>
  )
}
