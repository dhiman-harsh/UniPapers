import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../lib/api'

export const authContext = createContext({
  user: null,
  token: null,
  isLoggedIn: false,
  loading: false,
  login: async () => {},
  signup: async () => {},
  loginWithGoogle: async () => {},
  logout: async () => {},
  refreshMe: async () => {},
  setUser: () => {},
})

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const clearAuth = useCallback(() => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }, [])

  const refreshMe = useCallback(
    async (activeToken = token) => {
      if (!activeToken) return null
      try {
        const res = await apiRequest('/auth/me', {
          token: activeToken,
          onUnauthorized: clearAuth,
        })
        setUser(res.user)
        return res.user
      } catch {
        return null
      }
    },
    [token, clearAuth]
  )

  useEffect(() => {
    if (token) refreshMe(token)
  }, [token, refreshMe])

  const login = useCallback(async ({ email, password }) => {
    setLoading(true)
    try {
      const res = await apiRequest('/auth/login', {
        method: 'POST',
        body: { email, password },
      })
      localStorage.setItem('token', res.token)
      setToken(res.token)
      setUser(res.user)
      return res
    } finally {
      setLoading(false)
    }
  }, [])

  const signup = useCallback(async ({ fullName, email, password }) => {
    setLoading(true)
    try {
      const res = await apiRequest('/auth/signup', {
        method: 'POST',
        body: { fullName, email, password },
      })
      localStorage.setItem('token', res.token)
      setToken(res.token)
      setUser(res.user)
      return res
    } finally {
      setLoading(false)
    }
  }, [])

  const loginWithGoogle = useCallback(async (payload) => {
    setLoading(true)
    try {
      const res = await apiRequest('/auth/google', {
        method: 'POST',
        body: payload,
      })
      localStorage.setItem('token', res.token)
      setToken(res.token)
      setUser(res.user)
      return res
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      if (token) await apiRequest('/auth/logout', { method: 'POST', token })
    } catch {}
    clearAuth()
  }, [token, clearAuth])

  const value = useMemo(
    () => ({
      user,
      token,
      isLoggedIn: Boolean(token),
      loading,
      login,
      signup,
      loginWithGoogle,
      logout,
      refreshMe,
      setUser,
    }),
    [user, token, loading, login, signup, loginWithGoogle, logout, refreshMe]
  )

  return <authContext.Provider value={value}>{children}</authContext.Provider>
}

export default AuthProvider