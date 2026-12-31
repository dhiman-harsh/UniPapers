const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function apiRequest(
  path,
  { method = 'GET', token, adminId, body, isForm = false, onUnauthorized } = {}
) {
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  if (adminId) headers.id = String(adminId)
  if (!isForm && body !== undefined) headers['Content-Type'] = 'application/json'

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (res.status === 401) {
    onUnauthorized?.()
  }

  let data = {}
  try {
    data = await res.json()
  } catch {}

  if (!res.ok || data?.success === false) {
    const err = new Error(data?.message || `Request failed (${res.status})`)
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}