import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { MediaType } from '../types'

export interface Filters {
  query: string
  types: Record<MediaType, boolean>
  year: string
  month: string
  collection: string
}

export const DEFAULT_COLLECTION = 'ЗАГРУЗИТЬ 22 июня 26'

const defaultFilters: Filters = {
  query: '',
  types: { фотография: true, документ: true, видео: true, аудио: true },
  year: '',
  month: '',
  collection: DEFAULT_COLLECTION,
}

interface FilterContextValue {
  filters: Filters
  setFilters: (patch: Partial<Filters>) => void
  resetFilters: () => void
  leftOpen: boolean
  rightOpen: boolean
  setLeftOpen: (v: boolean) => void
  setRightOpen: (v: boolean) => void
}

const FilterContext = createContext<FilterContextValue | null>(null)

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFiltersState] = useState<Filters>(defaultFilters)
  const [leftOpen, setLeftOpen] = useState(true)
  const [rightOpen, setRightOpen] = useState(true)
  const value = useMemo(
    () => ({
      filters,
      setFilters: (patch: Partial<Filters>) => setFiltersState((prev) => ({ ...prev, ...patch })),
      resetFilters: () => setFiltersState(defaultFilters),
      leftOpen,
      rightOpen,
      setLeftOpen,
      setRightOpen,
    }),
    [filters, leftOpen, rightOpen],
  )
  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
}

export function useFilters() {
  const ctx = useContext(FilterContext)
  if (!ctx) throw new Error('useFilters вне FilterProvider')
  return ctx
}
