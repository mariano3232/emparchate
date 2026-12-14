import { connection } from 'next/server'
import { storeUrl } from '../../../store'

function allowed(parts: string[]) {
  if (parts.some((part) => !part || part === '.' || part === '..')) return false
  if (parts.length === 1 && (parts[0] === 'login' || parts[0] === 'cart')) return true
  if (parts.length === 2 && parts[0] === 'cart' && parts[1] === 'add-item') return true
  if (parts.length === 3 && parts[0] === 'cart' && parts[1] === 'item') return true
  return false
}

async function proxy(request: Request, context: { params: Promise<{ path: string[] }> }) {
  await connection()
  const { path } = await context.params
  if (!allowed(path)) {
    return Response.json({ message: 'No se pudo actualizar el carrito' }, { status: 404 })
  }

  const headers = new Headers()
  for (const name of ['accept', 'authorization', 'content-type']) {
    const value = request.headers.get(name)
    if (value) headers.set(name, value)
  }

  const target = `${storeUrl()}/wp-json/cocart/v2/${path.map((part) => encodeURIComponent(part)).join('/')}`
  const hasBody = request.method !== 'GET' && request.method !== 'HEAD'
  const upstream = await fetch(target, {
    method: request.method,
    headers,
    body: hasBody ? await request.text() : undefined,
    cache: 'no-store',
  })

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: {
      'content-type': upstream.headers.get('content-type') || 'application/json',
    },
  })
}

export const GET = proxy
export const POST = proxy
export const DELETE = proxy
