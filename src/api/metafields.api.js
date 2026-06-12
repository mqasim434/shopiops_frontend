import api, { unwrapData } from './axios'

export async function getMetafieldDefinitions() {
  const { data } = await api.get('/v1/metafields/definitions')
  return unwrapData(data)
}

export async function getProductMetafields(productId) {
  const { data } = await api.get(`/v1/metafields/${productId}`)
  return unwrapData(data)
}
