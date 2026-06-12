import api, { unwrapData } from './axios'

export async function connectStore() {
  const { data } = await api.post('/v1/auth/connect')
  return unwrapData(data)
}

export async function getMe() {
  const { data } = await api.get('/v1/auth/me')
  return unwrapData(data)
}

export async function disconnectStore() {
  const { data } = await api.delete('/v1/auth/disconnect')
  return unwrapData(data)
}
