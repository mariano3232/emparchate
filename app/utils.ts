export function formatPrice(price: string) {
  const value = Number(price)
  if (!Number.isFinite(value)) return price
  return `$ ${value.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`
}
