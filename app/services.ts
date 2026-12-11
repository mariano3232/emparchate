// import WooCommerceRestApi from "@woocommerce/woocommerce-rest-api";
const WooCommerceRestApi = require("@woocommerce/woocommerce-rest-api").default;

const api = new WooCommerceRestApi({
  url: "https://farmacia-cosentino.com.ar",
  consumerKey: "ck_f4a5586f1e6704e8f1bbc9a194eac2b7602d24b5",
  consumerSecret: "cs_8cbbdd048ce473539ef8eedb5da190856e0955d5",
  version: "wc/v3"
});

// List products
export function getProducts() {
  return api.get("products", {
    per_page: 20,
  })
    .then((response: any) => {
      console.log("Products:", response.data);
      return response.data;
    })
    .catch((error: any) => {
      console.error("Error fetching products:", error);
      throw new Error("Error fetching products");
    });
}

// Get a single product
export function getProduct(id: string | number) {
  return api.get(`products/${id}`)
    .then((response: any) => response.data)
    .catch((error: any) => {
      console.error("Error fetching product:", error);
      throw new Error("Error fetching product");
    });
}

const SESSION_KEY = "emparchate-session"
export const AUTH_EVENT = "emparchate-auth"

export type Session = {
  auth: string
  name: string
  email: string
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as Session
  } catch {
    return null
  }
}

function storeSession(session: Session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  window.dispatchEvent(new Event(AUTH_EVENT))
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
  window.dispatchEvent(new Event(AUTH_EVENT))
}

export function registerAccount(name: string, email: string, password: string) {
  const username = email.split("@")[0].replace(/[^a-zA-Z0-9._-]/g, "") || "usuario"
  return api.post("customers", {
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

export function login(username: string, password: string) {
  const auth = btoa(unescape(encodeURIComponent(`${username}:${password}`)))
  return fetch("https://farmacia-cosentino.com.ar/wp-json/cocart/v2/login", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify({ username, password }),
  }).then(async (res) => {
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data?.message || "No se pudo iniciar sesión")
    const session = {
      auth,
      name: data.display_name || data.first_name || username,
      email: data.email || username,
    }
    storeSession(session)
    return session
  })
}

const COCART = "https://farmacia-cosentino.com.ar/wp-json/cocart/v2"

function cocartHeaders(json = false) {
  const session = getSession()
  if (!session) return null
  const headers: Record<string, string> = {
    Accept: "application/json",
    Authorization: `Basic ${session.auth}`,
  }
  if (json) headers["Content-Type"] = "application/json"
  return headers
}

function cocart(path: string, init: RequestInit) {
  return fetch(`${COCART}${path}`, init).then(async (res) => {
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data?.message || "No se pudo actualizar el carrito")
    return data
  })
}

export function getCart() {
  const headers = cocartHeaders()
  if (!headers) return Promise.resolve(null)
  return cocart("/cart", { headers })
}

export function updateCartItem(itemKey: string, quantity: number) {
  const headers = cocartHeaders(true)
  if (!headers) return Promise.resolve(null)
  return cocart(`/cart/item/${encodeURIComponent(itemKey)}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ quantity: String(quantity) }),
  })
}

export function removeCartItem(itemKey: string) {
  const headers = cocartHeaders()
  if (!headers) return Promise.resolve(null)
  return cocart(`/cart/item/${encodeURIComponent(itemKey)}`, {
    method: "DELETE",
    headers,
  })
}

export function addCartItem(productId: string | number, quantity = 1) {
  const headers = cocartHeaders(true)
  if (!headers) return Promise.resolve(null)
  return cocart("/cart/add-item", {
    method: "POST",
    headers,
    body: JSON.stringify({ id: String(productId), quantity: String(quantity) }),
  })
}

