import { apiRequest } from './api'

export const COURSE_OPTIONS = [
  { value: 'core', label: 'CORE' },
  { value: 'aec', label: 'AEC' },
  { value: 'sec', label: 'SEC' },
  { value: 'vac', label: 'VAC' },
  { value: 'voc', label: 'VOC' },
  { value: 'mdc', label: 'MDC' },
  { value: 'other', label: 'OTHER' },
]

export async function fetchPapers(filters = {}) {
  const params = new URLSearchParams()
  if (filters.program) params.set('program', filters.program)
  if (filters.course) params.set('course', filters.course)
  if (filters.semester) params.set('semester', filters.semester)
  if (filters.year) params.set('year', filters.year)
  if (filters.q) params.set('q', filters.q)
  const qs = params.toString() ? `?${params.toString()}` : ''
  const data = await apiRequest(`/paper${qs}`)
  return data.papers || []
}

export async function fetchPaperById(id) {
  const data = await apiRequest(`/paper/${id}`)
  return data.paper
}

export async function uploadPaper(formData, token, onUnauthorized) {
  return apiRequest('/paper/upload', {
    method: 'POST',
    token,
    body: formData,
    isForm: true,
    onUnauthorized,
  })
}

export async function toggleUpvote(id, token, onUnauthorized) {
  return apiRequest(`/paper/${id}/upvote`, { method: 'POST', token, onUnauthorized })
}

export async function trackDownload(id) {
  return apiRequest(`/paper/${id}/download`, { method: 'POST' })
}

export async function reportPaper(id, reason, token) {
  return apiRequest(`/paper/${id}/report`, {
    method: 'POST',
    token,
    body: { reason },
  })
}