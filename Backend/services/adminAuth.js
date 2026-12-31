const sessions = new Map()

export const setSessionId = (id, adminData) => {
  if (!id) return
  sessions.set(String(id), { ...adminData, createdAt: Date.now() })
}

export const getSessionId = (id) => {
  if (!id) return null
  return sessions.get(String(id)) || null
}

export const deleteSessionId = (id) => {
  if (!id) return
  sessions.delete(String(id))
}