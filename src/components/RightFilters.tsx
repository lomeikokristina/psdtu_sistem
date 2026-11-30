import { MapPin } from 'lucide-react'
import { DEFAULT_COLLECTION, useFilters } from '../context/FilterContext'
import type { MediaType } from '../types'

const TYPES: MediaType[] = ['фотография', 'документ', 'видео', 'аудио']
const YEARS = ['', '2024', '2025', '2026']
const MONTHS = [
  { v: '', l: 'любой месяц' },
  { v: '01', l: 'январь' },
  { v: '02', l: 'февраль' },
  { v: '03', l: 'март' },
  { v: '04', l: 'апрель' },
  { v: '05', l: 'май' },
  { v: '06', l: 'июнь' },
]

export function RightFilters() {
  const { filters, setFilters, resetFilters, rightOpen, setRightOpen } = useFilters()
  if (!rightOpen) return null
  return (
    <aside className="z-20 flex h-full w-[min(100%,250px)] shrink-0 flex-col bg-sidebar px-3 py-3 text-white xl:w-[250px]">
      <div className="mb-2 flex items-center justify-between xl:hidden">
        <span className="text-sm font-semibold">Поиск</span>
        <button type="button" onClick={() => setRightOpen(false)} aria-label="Закрыть фильтры">
          ×
        </button>
      </div>
      <label className="sr-only" htmlFor="global-search">
        Искать
      </label>
      <input
        id="global-search"
        className="mb-3 w-full rounded-sm border-0 bg-white px-2 py-1.5 text-sm text-black"
        placeholder="искать..."
        value={filters.query}
        onChange={(e) => setFilters({ query: e.target.value })}
      />
      <fieldset className="mb-3 space-y-1 text-sm">
        <legend className="sr-only">Типы материалов</legend>
        {TYPES.map((t) => (
          <label key={t} className="flex items-center gap-2">
            <input type="checkbox" checked={filters.types[t]} onChange={(e) => setFilters({ types: { ...filters.types, [t]: e.target.checked } })} />
            {t}
          </label>
        ))}
      </fieldset>
      <p className="mb-1 text-sm">Темы и категории материалов медиаархива</p>
      <textarea
        className="mb-2 h-16 w-full resize-none rounded-sm bg-white p-1 text-sm text-black"
        value={filters.collection === DEFAULT_COLLECTION ? '' : filters.collection}
        onChange={(e) => setFilters({ collection: e.target.value || DEFAULT_COLLECTION })}
        aria-label="Темы и категории"
      />
      <p className="mb-1 text-sm">по дате</p>
      <div className="mb-3 flex gap-2">
        <select className="flex-1 rounded-sm bg-white px-1 py-1 text-sm text-black" value={filters.year} onChange={(e) => setFilters({ year: e.target.value })} aria-label="Год">
          {YEARS.map((y) => (
            <option key={y || 'any'} value={y}>
              {y || 'любой год'}
            </option>
          ))}
        </select>
        <select className="flex-1 rounded-sm bg-white px-1 py-1 text-sm text-black" value={filters.month} onChange={(e) => setFilters({ month: e.target.value })} aria-label="Месяц">
          {MONTHS.map((m) => (
            <option key={m.v || 'any'} value={m.v}>
              {m.l}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-3 flex gap-2">
        <button type="button" className="flex-1 rounded-full bg-accent py-1 text-sm font-semibold hover:bg-accent-hover" onClick={resetFilters}>
          очистить
        </button>
        <button type="button" className="flex-1 rounded-full bg-accent py-1 text-sm font-semibold hover:bg-accent-hover">
          искать
        </button>
      </div>
      <p className="mt-auto flex items-center gap-1 text-sm text-white/80">
        <MapPin size={14} aria-hidden="true" /> геопоиск
      </p>
      <p className="text-sm text-white/70">к расширенному поиску</p>
    </aside>
  )
}
