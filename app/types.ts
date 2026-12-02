export type Product = {
  id: number
  name: string
  price: string
  regular_price?: string
  short_description?: string
  description?: string
  images?: { src?: string }[]
  categories?: { name: string }[]
}
