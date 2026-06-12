import api, { unwrapData } from './axios'

export async function getProducts({ limit = 50, pageInfo } = {}) {
  const params = { limit }
  if (pageInfo) params.page_info = pageInfo
  const { data } = await api.get('/v1/products', { params })
  return unwrapData(data)
}

export async function getProductCount() {
  const { data } = await api.get('/v1/products/count')
  return unwrapData(data)
}

export async function getProduct(productId) {
  const { data } = await api.get(`/v1/products/${productId}`)
  return unwrapData(data)
}
