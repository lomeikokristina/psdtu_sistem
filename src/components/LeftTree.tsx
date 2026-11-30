import { Folder } from 'lucide-react'
import { useFilters } from '../context/FilterContext'
import { TREE_NODES } from '../data'

export function LeftTree() {
  const { filters, setFilters, leftOpen, setLeftOpen } = useFilters()
  if (!leftOpen) {
    return (
      <button
        type="button"
        className="tree-tab hidden h-28 items-center justify-center bg-[#6a6a6a] px-1 text-[11px] font-bold tracking-widest text-white lg:flex"
        onClick={() => setLeftOpen(true)}
        aria-label="Показать обзор"
      >
        ОБЗОР
      </button>
    )
  }
  return (
    <aside className="relative z-20 flex h-full w-[min(100%,280px)] shrink-0 flex-col bg-[#dcdcdc] lg:w-[280px]">
      <button
        type="button"
        className="tree-tab absolute -right-7 top-16 hidden h-24 items-center justify-center bg-[#6a6a6a] px-1 text-[11px] font-bold tracking-widest text-white lg:flex"
        onClick={() => setLeftOpen(false)}
        aria-label="Скрыть обзор"
      >
        ОБЗОР
      </button>
      <div className="flex items-center justify-between bg-brand-dark px-2 py-1 text-xs text-white lg:hidden">
        Обзор
        <button type="button" onClick={() => setLeftOpen(false)} aria-label="Закрыть обзор">
          ×
        </button>
      </div>
      <ul className="flex-1 space-y-1 overflow-auto p-2">
        {TREE_NODES.map((node) => {
          const active = filters.collection === node
          return (
            <li key={node}>
              <button
                type="button"
                onClick={() => setFilters({ collection: node })}
                className={`flex w-full items-center gap-2 rounded-sm px-2 py-2 text-left text-[12px] text-white ${active ? 'bg-[#3f3f3f]' : 'bg-tree hover:bg-[#4a4a4a]'}`}
              >
                <Folder size={14} aria-hidden="true" />
                {node}
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
