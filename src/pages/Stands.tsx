import { Breadcrumbs } from '../components/Breadcrumbs'
import { Skeleton } from '../components/Skeleton'
import { StatusBadge } from '../components/StatusBadge'
import { stands } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'

export function Stands() {
  const { loading } = usePageLoad()
  if (loading) return <Skeleton />
  return (
    <div className="space-y-4">
      <Breadcrumbs items={['Центр управления', 'Инфостенды']} />
      <h1 className="text-xl font-semibold text-brand">Инфостенды</h1>
      <div className="grid gap-3 md:grid-cols-2">
        {stands.map((s) => (
          <article key={s.id} className="rounded border border-neutral-300 bg-white p-3">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-semibold">{s.name}</h2>
              <StatusBadge tone={s.online ? 'green' : 'red'}>{s.online ? 'онлайн' : 'офлайн'}</StatusBadge>
              <StatusBadge tone={s.kioskMode ? 'blue' : 'gray'}>{s.kioskMode ? 'KioskMode' : 'обычный'}</StatusBadge>
            </div>
            <p className="text-sm text-neutral-600">{s.location}</p>
            <p className="text-sm">IP: {s.ip}</p>
            <p className="text-sm">Последняя синхронизация: {s.lastSync}</p>
            <p className="text-sm">Файлов в папке images: {s.localFiles}</p>
          </article>
        ))}
      </div>
      <section className="overflow-x-auto rounded border border-neutral-300 bg-white">
        <h2 className="border-b px-3 py-2 text-sm font-semibold">Что сейчас показывается</h2>
        <table className="data-table min-w-full text-left text-sm">
          <thead className="table-head text-[11px]">
            <tr>
              <th>Стенд</th>
              <th>Материал</th>
              <th>Длительность, с</th>
              <th>Хранилище</th>
              <th>Локальная папка</th>
            </tr>
          </thead>
          <tbody>
            {stands.flatMap((s) =>
              s.playlist.map((p) => {
                const mismatch = p.inStorage !== p.inLocalFolder
                return (
                  <tr key={`${s.id}-${p.materialTitle}`} className={`border-t ${mismatch ? 'bg-red-50' : ''}`}>
                    <td>{s.name}</td>
                    <td>{p.materialTitle}</td>
                    <td>{p.durationSec}</td>
                    <td>{p.inStorage ? 'есть' : 'нет'}</td>
                    <td>{p.inLocalFolder ? 'есть' : 'нет'}</td>
                  </tr>
                )
              }),
            )}
          </tbody>
        </table>
        <p className="px-3 py-2 text-xs text-neutral-500">Красным выделены расхождения между хранилищем и локальной папкой images.</p>
      </section>
    </div>
  )
}
