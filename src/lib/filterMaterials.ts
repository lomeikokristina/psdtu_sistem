import { DEFAULT_COLLECTION, type Filters } from '../context/FilterContext'
import type { Material } from '../types'

export function filterMaterials(list: Material[], filters: Filters): Material[] {
  return list.filter((m) => {
    if (!filters.types[m.type]) return false
    const q = filters.query.trim().toLowerCase()
    if (q && !`${m.title} ${m.category} ${m.owner}`.toLowerCase().includes(q)) return false
    if (filters.year && !m.addedAt.startsWith(filters.year)) return false
    if (filters.month && m.addedAt.slice(5, 7) !== filters.month) return false
    if (filters.collection && filters.collection !== DEFAULT_COLLECTION && m.category !== filters.collection) {
      return false
    }
    return true
  })
}

export function paginate<T>(list: T[], page: number, pageSize: number): T[] {
  if (pageSize === 0) return list
  const start = (page - 1) * pageSize
  return list.slice(start, start + pageSize)
}
