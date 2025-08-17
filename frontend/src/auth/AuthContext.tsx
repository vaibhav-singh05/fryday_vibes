import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import client from '../api/client'
import { jwtDecode } from 'jwt-decode'

type JwtPayload = { exp: number, username?: string }

type AuthContextType = {
  accessToken: string | null
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  register: (username: string, email: string, password: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(() => localStorage.getItem('accessToken'))
  const [refreshToken, setRefreshToken] = useState<string | null>(() => localStorage.getItem('refreshToken'))

  useEffect(() => {
    if (!accessToken || !refreshToken) return
    const interval = setInterval(async () => {
      try {
        const payload = jwtDecode<JwtPayload>(accessToken)
        const isExpiring = payload.exp * 1000 - Date.now() < 60_000
        if (isExpiring) {
          const res = await client.post('token/refresh/', { refresh: refreshToken })
          setAccessToken(res.data.access)
          localStorage.setItem('accessToken', res.data.access)
        }
      } catch {}
    }, 30_000)
    return () => clearInterval(interval)
  }, [accessToken, refreshToken])

  useEffect(() => {
    const id = client.interceptors.request.use((config) => {
      if (accessToken) {
        config.headers = config.headers ?? {}
        config.headers.Authorization = `Bearer ${accessToken}`
      }
      return config
    })
    return () => client.interceptors.request.eject(id)
  }, [accessToken])

  async function login(username: string, password: string) {
    const res = await client.post('token/', { username, password })
    setAccessToken(res.data.access)
    setRefreshToken(res.data.refresh)
    localStorage.setItem('accessToken', res.data.access)
    localStorage.setItem('refreshToken', res.data.refresh)
  }

  function logout() {
    setAccessToken(null)
    setRefreshToken(null)
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }

  async function register(username: string, email: string, password: string) {
    await client.post('users/register/', { username, email, password })
  }

  const value = useMemo(() => ({ accessToken, isAuthenticated: !!accessToken, login, logout, register }), [accessToken])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}


