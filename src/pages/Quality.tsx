import { useMemo } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Skeleton'
import { materials } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'
import type { Material } from '../types'

export function Quality() {
  const { loading } = usePageLoad()

  const duplicates = useMemo(() => {
    const map = new Map<string, Material[]>()
    materials.forEach((m) => map.set(m.fileHash, [...(map.get(m.fileHash) ?? []), m]))
    return Array.from(map.entries()).filter(([, list]) => list.length > 1)
  }, [])

  const noMeta = materials.filter((m) => !m.hasMetadata)

  if (loading) return <Skeleton rows={8} />

  return (
    <div className="space-y-5">
      <Breadcrumbs items={['Центр управления', 'Качество данных']} />
      <h1 className="text-xl font-semibold text-brand">Качество данных</h1>
      <section>
        <h2 className="mb-2 text-sm font-semibold">Дубликаты по хешу файла ({duplicates.length})</h2>
        {duplicates.length === 0 ? (
          <EmptyState title="Дубликатов не найдено" />
        ) : (
          <div className="space-y-2">
            {duplicates.map(([hash, list]) => (
              <div key={hash} className="rounded border border-neutral-300 bg-white p-3">
                <p className="text-xs text-neutral-500">Хеш: {hash}</p>
                <ul className="mt-1 list-disc pl-5 text-sm">
                  {list.map((m) => (
                    <li key={m.id}>
                      № {m.id} — {m.title} ({m.owner}, добавлен {m.addedAt})
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
      <section>
        <h2 className="mb-2 text-sm font-semibold">Материалы без метаданных ({noMeta.length})</h2>
        {noMeta.length === 0 ? (
          <EmptyState title="Все материалы описаны" />
        ) : (
          <div className="overflow-x-auto rounded border border-neutral-300 bg-white">
            <table className="data-table min-w-full text-left text-sm">
              <thead className="table-head text-[11px]">
                <tr>
                  <th>№</th>
                  <th>Название</th>
                  <th>Статус</th>
                  <th>Владелец</th>
                  <th>Добавлен</th>
                </tr>
              </thead>
              <tbody>
                {noMeta.map((m) => (
                  <tr key={m.id} className="border-t">
                    <td>{m.id}</td>
                    <td>{m.title}</td>
                    <td>{m.status}</td>
                    <td>{m.owner}</td>
                    <td>{m.addedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
