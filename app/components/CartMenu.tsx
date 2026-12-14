'use client'

import { useEffect, useState } from 'react'
import { getSession } from '../services'
import { formatPrice } from '../utils'
import { useCart } from './CartProvider'

const MP_SDK = 'https://sdk.mercadopago.com/js/v2'

type WalletController = { unmount: () => void }

type MercadoPagoCheckout = {
  bricks: () => {
    create: (
      brick: 'wallet',
      containerId: string,
      settings: { initialization: { preferenceId: string } },
    ) => Promise<WalletController>
  }
}

function loadMercadoPago(publicKey: string) {
  const ready = () => {
    const MercadoPago = (window as Window & { MercadoPago?: new (key: string) => MercadoPagoCheckout }).MercadoPago
    if (!MercadoPago) throw new Error('No se pudo cargar Mercado Pago')
    return new MercadoPago(publicKey)
  }

  if ((window as Window & { MercadoPago?: unknown }).MercadoPago) return Promise.resolve(ready())

  return new Promise<MercadoPagoCheckout>((resolve, reject) => {
    const finish = () => {
      try {
        resolve(ready())
      } catch (error) {
        reject(error)
      }
    }
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${MP_SDK}"]`)
    if (existing) {
      existing.addEventListener('load', finish, { once: true })
      existing.addEventListener('error', () => reject(new Error('No se pudo cargar Mercado Pago')), { once: true })
      return
    }
    const script = document.createElement('script')
    script.src = MP_SDK
    script.async = true
    script.onload = finish
    script.onerror = () => reject(new Error('No se pudo cargar Mercado Pago'))
    document.body.appendChild(script)
  })
}

const FREE_SHIPPING = 41000
const SHIPPING = 15000

export default function CartMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, units, error, busy, changeQuantity } = useCart()
  const [preferenceId, setPreferenceId] = useState('')
  const [payError, setPayError] = useState('')

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING
  const tax = Math.round((subtotal + shipping) * 0.21)
  const total = subtotal + shipping + tax
  const remaining = Math.max(0, FREE_SHIPPING - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100)
  const checkoutKey = items.map((item) => `${item.id}:${item.quantity}:${item.price}`).join('|')

  useEffect(() => {
    if (!open || items.length === 0) {
      setPreferenceId('')
      setPayError('')
      return
    }
    const session = getSession()
    if (!session) {
      setPreferenceId('')
      setPayError('Iniciá sesión para pagar.')
      return
    }

    let cancelled = false
    setPayError('')
    setPreferenceId('')
    fetch('/api/checkout', {
      method: 'POST',
      headers: { Authorization: `Basic ${session.auth}` },
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}))
        if (!res.ok) throw new Error(data?.error || 'No se pudo iniciar el pago')
        if (!cancelled) setPreferenceId(data.id)
      })
      .catch((err) => {
        if (!cancelled) setPayError(err instanceof Error ? err.message : 'No se pudo iniciar el pago')
      })

    return () => {
      cancelled = true
    }
  }, [open, checkoutKey, items.length])

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_MP_PUBLIC_KEY
    if (!preferenceId) return
    if (!publicKey) {
      setPayError('Falta NEXT_PUBLIC_MP_PUBLIC_KEY')
      return
    }

    let cancelled = false
    let controller: WalletController | undefined
    loadMercadoPago(publicKey)
      .then((mp) => {
        if (cancelled) return
        return mp.bricks().create('wallet', 'walletBrick_container', {
          initialization: { preferenceId },
        })
      })
      .then((brick) => {
        if (cancelled) brick?.unmount()
        else controller = brick
      })
      .catch((err) => {
        if (!cancelled) setPayError(err instanceof Error ? err.message : 'No se pudo abrir Mercado Pago')
      })

    return () => {
      cancelled = true
      controller?.unmount()
    }
  }, [preferenceId])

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
              {error ? <p className="text-sm">{error}</p> : null}
              {items.map((item) => (
                <article key={item.id} className="relative rounded-lg">
                  <button
                    type="button"
                    aria-label={`Quitar ${item.name}`}
                    disabled={busy}
                    onClick={() => changeQuantity(item.id, 0)}
                    className="absolute top-2 right-2 text-xl leading-none disabled:opacity-50"
                  >
                    <span className="inline-block rotate-45">+</span>
                  </button>
                  <div className="flex items-start justify-between gap-3 pr-6 border rounded px-2 pt-3 pb-6">
                    <div>
                      <p className="text-6xl leading-none tracking-[-0.04em]">X{item.quantity}</p>
                      <p className="mt-2 text-xl tracking-[-0.04em]">{item.name}</p>
                    </div>
                    <div className="pt-6 text-right">
                      <p className="text-lg leading-none my-4">{formatPrice(String(item.price))}</p>
                      <p className="text-lg leading-none">{formatPrice(String(item.total))}</p>
                    </div>
              
                  </div>
                  <div className="mt-3 ml-auto flex h-7 w-[50px] items-center justify-between rounded-md border border-[#322521] text-sm">
                    <button disabled={busy} type="button" className='w-full border-r h-full cursor-pointer' aria-label="Restar" onClick={() => changeQuantity(item.id, item.quantity - 1)}>
                      -
                    </button>
                    {/* <span className="border-x border-[#322521] px-2">{item.quantity}</span> */}
                    <button disabled={busy} type="button" className='w-full h-full cursor-pointer' aria-label="Sumar" onClick={() => changeQuantity(item.id, item.quantity + 1)}>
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
          {payError ? <p className="mb-2 text-sm">{payError}</p> : null}
          {preferenceId && !payError ? (
            <div id="walletBrick_container" />
          ) : (
            <button type="button" disabled className="flex h-14 w-full items-center justify-center rounded-md bg-[#C6D66B] disabled:opacity-60">
              <img src="/icons/buyBag.png" alt="Finalizar compra" className="h-9 w-9" />
            </button>
          )}
        </div>
      </aside>
    </div>
  )
}
