"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface AuthUser {
  name: string
  email: string
  role: string
  avatar: string
}

interface AuthContextType {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  verifyMfa: (code: string) => Promise<boolean>
  logout: () => void
  needsMfa: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>({
    name: "Raj Kumar",
    email: "bkumar@fmg.com",
    role: "Super Admin",
    avatar: "RK",
  })
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [needsMfa, setNeedsMfa] = useState(false)

  const login = async (_email: string, _password: string): Promise<boolean> => {
    // Mock authentication - in production, this would call AD auth API
    await new Promise((r) => setTimeout(r, 1500))
    setNeedsMfa(true)
    return true
  }

  const verifyMfa = async (_code: string): Promise<boolean> => {
    // Mock MFA verification
    await new Promise((r) => setTimeout(r, 1000))
    setNeedsMfa(false)
    setIsAuthenticated(true)
    setUser({
      name: "Raj Kumar",
      email: "bkumar@fmg.com",
      role: "Super Admin",
      avatar: "RK",
    })
    return true
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setNeedsMfa(false)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, verifyMfa, logout, needsMfa }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}
