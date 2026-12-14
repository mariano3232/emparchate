'use server'

import { woocommerceCredentials } from './store'

const WooCommerceRestApi = require("@woocommerce/woocommerce-rest-api").default

function api() {
  const { url, consumerKey, consumerSecret } = woocommerceCredentials()
  return new WooCommerceRestApi({
    url,
    consumerKey,
    consumerSecret,
    version: "wc/v3",
  })
}

export async function getProducts() {
  return api().get("products", {
    per_page: 20,
  })
    .then((response: { data: unknown }) => response.data)
    .catch((error: unknown) => {
      console.error("Error fetching products:", error)
      throw new Error("Error fetching products")
    })
}

export async function getProduct(id: string | number) {
  return api().get(`products/${id}`)
    .then((response: { data: unknown }) => response.data)
    .catch((error: unknown) => {
      console.error("Error fetching product:", error)
      throw new Error("Error fetching product")
    })
}

export async function registerAccount(name: string, email: string, password: string) {
  const username = email.split("@")[0].replace(/[^a-zA-Z0-9._-]/g, "") || "usuario"
  return api().post("customers", {
    email,
    first_name: name,
    username,
    password,
  }).then((response: { data: unknown }) => response.data)
    .catch((error: { response?: { data?: { message?: string } } }) => {
      const message = error?.response?.data?.message || "No se pudo crear la cuenta"
      throw new Error(message.replace(/<[^>]+>/g, ""))
    })
}
