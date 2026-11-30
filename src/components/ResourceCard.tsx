import { Download, Pencil, Share2 } from 'lucide-react'
import type { Material } from '../types'

const palette = ['#2a6aa5', '#3d8b40', '#8b3d3d', '#5a4a8b', '#b07a12']

export function ResourceCard({ item, onAction }: { item: Material; onAction: (msg: string) => void }) {
  const color = palette[item.id % palette.length]
  return (
    <article className="overflow-hidden rounded border border-neutral-300 bg-white shadow-sm">
      <div className="relative h-28" style={{ background: `linear-gradient(135deg, ${color}, #1b3a61)` }}>
        <span className="absolute left-0 top-0 bg-black/55 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{item.format}</span>
      </div>
      <div className="px-2 py-2">
        <p className="truncate text-sm font-medium" title={item.title}>
          {item.title}
        </p>
        <p className="text-xs text-neutral-500">{item.category}</p>
        <p className="text-[11px] text-neutral-400">№ {item.id} · скачиваний: {item.downloads}</p>
        <div className="mt-1 flex gap-2 text-neutral-600">
          <button type="button" aria-label="Редактировать" onClick={() => onAction('Редактирование недоступно в прототипе')}>
            <Pencil size={14} />
          </button>
          <button type="button" aria-label="Скачать" onClick={() => onAction('Скачивание недоступно в прототипе')}>
            <Download size={14} />
          </button>
          <button type="button" aria-label="Поделиться" onClick={() => onAction('Публикация ссылки недоступна в прототипе')}>
            <Share2 size={14} />
          </button>
        </div>
      </div>
    </article>
  )
}
