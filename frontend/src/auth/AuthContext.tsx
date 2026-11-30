import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { authApi } from '../api/nexus.ts'
import type { AppUser } from '../types.ts'

interface AuthContextValue {
  user: AppUser | null
  token: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (fullName: string, email: string, password: string) => Promise<void>
  logout: () => void
}
const AuthContext = createContext<AuthContextValue | null>(null)

function readUserFromToken(token: string): Partial<AppUser> {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return {
      id: Number(payload.userId),
      email: payload.sub,
      role: Array.isArray(payload.roles) ? payload.roles[0] : payload.roles,
    }
  } catch { return {} }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('nexus_access_token'))
  const [user, setUser] = useState<AppUser | null>(() => {
    const saved = localStorage.getItem('nexus_user')
    if (saved) { try { return JSON.parse(saved) as AppUser } catch { /* ignore */ } }
    const currentToken = localStorage.getItem('nexus_access_token')
    return currentToken ? readUserFromToken(currentToken) as AppUser : null
  })

  const login = async (email: string, password: string) => {
    const result = await authApi.login(email, password)
    localStorage.setItem('nexus_access_token', result.accessToken)
    setToken(result.accessToken)
    const tokenUser = readUserFromToken(result.accessToken)
    const nextUser = { ...tokenUser, fullName: email.split('@')[0] } as AppUser
    setUser(nextUser)
    localStorage.setItem('nexus_user', JSON.stringify(nextUser))
    if (tokenUser.id) {
      try {
        const profile = await (await import('../api/nexus.ts')).usersApi.get(tokenUser.id)
        setUser(profile)
        localStorage.setItem('nexus_user', JSON.stringify(profile))
      } catch { /* token identity is enough to continue; profile can be loaded later */ }
    }
  }

  const register = async (fullName: string, email: string, password: string) => {
    await authApi.register({ fullName, email, password })
    await login(email, password)
  }

  const logout = () => {
    localStorage.removeItem('nexus_access_token')
    localStorage.removeItem('nexus_user')
    setToken(null)
    setUser(null)
  }

  const value = useMemo(() => ({ user, token, loading: false, login, register, logout }), [user, token])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
