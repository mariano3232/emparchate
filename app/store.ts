function envValue(name: string) {
  return process.env[name]
}

export function storeUrl() {
  const url = envValue('WOOCOMMERCE_URL')
  if (!url) throw new Error('Falta WOOCOMMERCE_URL')
  return url.replace(/\/$/, '')
}

export function woocommerceCredentials() {
  const url = storeUrl()
  const consumerKey = envValue('WOOCOMMERCE_CONSUMER_KEY')
  const consumerSecret = envValue('WOOCOMMERCE_CONSUMER_SECRET')
  if (!consumerKey || !consumerSecret) {
    throw new Error('Faltan WOOCOMMERCE_CONSUMER_KEY o WOOCOMMERCE_CONSUMER_SECRET')
  }
  return { url, consumerKey, consumerSecret }
}

export function accessToken() {
  return envValue('MP_ACCESS_TOKEN')
}
