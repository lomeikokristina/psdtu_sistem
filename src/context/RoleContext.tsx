import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Role } from '../types'

interface RoleContextValue {
  role: Role
  setRole: (role: Role) => void
}

const RoleContext = createContext<RoleContextValue | null>(null)
const STORAGE_KEY = 'psdtu-demo-role'

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (saved === 'admin' || saved === 'editor' || saved === 'security' || saved === 'manager' || saved === 'viewer') {
      return saved
    }
    return 'admin'
  })
  const value = useMemo(
    () => ({
      role,
      setRole: (next: Role) => {
        sessionStorage.setItem(STORAGE_KEY, next)
        setRoleState(next)
      },
    }),
    [role],
  )
  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole вне RoleProvider')
  return ctx
}
