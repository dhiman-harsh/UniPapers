import { createContext, useCallback, useMemo, useState } from 'react'

export const AdminContext = createContext({
  admin: null,
  adminLogin: () => {},
  adminLogout: () => {},
})

const readSession = () => {
  const raw = localStorage.getItem('sessionId')
  return raw && !['null', 'undefined', 'false'].includes(raw) ? raw : null
}

const AdminContextProvider = ({ children }) => {
  const [admin, setAdmin] = useState(readSession)

  const adminLogin = useCallback((id) => {
    const clean = id && !['null', 'undefined', 'false'].includes(String(id)) ? String(id) : null
    if (clean) localStorage.setItem('sessionId', clean)
    else localStorage.removeItem('sessionId')
    setAdmin(clean)
  }, [])

  const adminLogout = useCallback(() => {
    localStorage.removeItem('sessionId')
    setAdmin(null)
  }, [])

  const value = useMemo(() => ({ admin, adminLogin, adminLogout }), [admin, adminLogin, adminLogout])
  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export default AdminContextProvider