import api, { unwrapData } from './axios'

export async function previewBulkEdit(payload) {
  const { data } = await api.post('/v1/bulk-editor/preview', payload)
  return unwrapData(data)
}

export async function createBulkJob(payload) {
  const { data } = await api.post('/v1/bulk-editor/jobs', payload)
  return unwrapData(data)
}

export async function getJobs() {
  const { data } = await api.get('/v1/bulk-editor/jobs')
  return unwrapData(data)
}

export async function getJob(jobId) {
  const { data } = await api.get(`/v1/bulk-editor/jobs/${jobId}`)
  return unwrapData(data)
}

export async function getJobResults(jobId) {
  const { data } = await api.get(`/v1/bulk-editor/jobs/${jobId}/results`)
  return unwrapData(data)
}

export async function applyJob(jobId) {
  const { data } = await api.post(`/v1/bulk-editor/jobs/${jobId}/apply`)
  return unwrapData(data)
}
