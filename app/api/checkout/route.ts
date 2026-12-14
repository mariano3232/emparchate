import { MercadoPagoConfig, Preference } from 'mercadopago'

const COCART = 'https://farmacia-cosentino.com.ar/wp-json/cocart/v2'
const FREE_SHIPPING = 41000
const SHIPPING = 10

type CocartItem = {
  item_key?: string
  id?: string | number
  name?: string
  price?: string | number
  quantity?: { value?: number } | number
}

function money(value: number) {
  return Math.round(value * 100) / 100
}

function quantityOf(item: CocartItem) {
  if (typeof item.quantity === 'number') return item.quantity
  return item.quantity?.value ?? 0
}

export async function POST(request: Request) {
  const token = process.env.MP_ACCESS_TOKEN
  if (!token) {
    return Response.json({ error: 'Falta MP_ACCESS_TOKEN' }, { status: 500 })
  }

  const authorization = request.headers.get('authorization')
  if (!authorization?.startsWith('Basic ')) {
    return Response.json({ error: 'Iniciá sesión para pagar.' }, { status: 401 })
  }

  const cartRes = await fetch(`${COCART}/cart`, {
    headers: { Accept: 'application/json', Authorization: authorization },
    cache: 'no-store',
  })
  const cart = await cartRes.json().catch(() => ({}))
  if (!cartRes.ok) {
    return Response.json({ error: cart?.message || 'No se pudo leer el carrito' }, { status: cartRes.status })
  }

  const rawItems: CocartItem[] = Array.isArray(cart.items) ? cart.items : Object.values(cart.items || {})
  const factor = 10 ** Number(cart.currency?.currency_minor_unit ?? 2)
  const items = rawItems
    .map((item) => ({
      id: String(item.item_key || item.id || ''),
      title: item.name || 'Producto',
      quantity: quantityOf(item),
      unit_price: money(Number(item.price) / factor),
      currency_id: 'ARS',
    }))
    .filter((item) => item.id && item.quantity > 0 && item.unit_price >= 0)

  if (!items.length) {
    return Response.json({ error: 'El carrito está vacío.' }, { status: 400 })
  }

  const subtotal = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0)
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING
  const tax = Math.round((subtotal + shipping) * 0.21)
  if (shipping > 0) {
    items.push({ id: 'envio', title: 'Envío', quantity: 1, unit_price: shipping, currency_id: 'ARS' })
  }
  if (tax > 0) {
    items.push({ id: 'iva', title: 'IVA', quantity: 1, unit_price: tax, currency_id: 'ARS' })
  }

  const origin = request.headers.get('origin') || ''
  const canReturn = origin.startsWith('https://') && !origin.includes('localhost') && !origin.includes('127.0.0.1')

  try {
    const preference = new Preference(new MercadoPagoConfig({ accessToken: token }))
    const created = await preference.create({
      body: {
        items,
        ...(canReturn
          ? {
              back_urls: {
                success: `${origin}/checkout/success`,
                failure: `${origin}/checkout/failure`,
                pending: `${origin}/checkout/pending`,
              },
              auto_return: 'approved',
            }
          : {}),
      },
    })

    if (!created.id) {
      return Response.json({ error: 'Mercado Pago no devolvió la preferencia.' }, { status: 502 })
    }

    return Response.json({ id: created.id })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'No se pudo crear el pago'
    return Response.json({ error: message }, { status: 502 })
  }
}
