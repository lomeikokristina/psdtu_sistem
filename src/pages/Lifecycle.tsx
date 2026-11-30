import { useMemo, useState } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { Skeleton } from '../components/Skeleton'
import { useToast } from '../context/ToastContext'
import { diskForecast, materials } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'

const TODAY = '2026-06-22'

function monthsBetween(from: string): number {
  const a = new Date(from)
  const b = new Date(TODAY)
  return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth())
}

function daysSince(from: string): number {
  return Math.floor((new Date(TODAY).getTime() - new Date(from).getTime()) / 86400000)
}

export function Lifecycle() {
  const { loading } = usePageLoad()
  const toast = useToast()
  const [unusedMonths, setUnusedMonths] = useState(3)
  const [stuckDays, setStuckDays] = useState(10)
  const [selected, setSelected] = useState<number[]>([])
  const [confirmOpen, setConfirmOpen] = useState(false)

  const unused = useMemo(
    () => materials.filter((m) => m.views === 0 || !m.lastViewed || monthsBetween(m.lastViewed) >= unusedMonths),
    [unusedMonths],
  )
  const stuck = useMemo(() => materials.filter((m) => m.status === 'ожидающий утверждения' && daysSince(m.addedAt) >= stuckDays), [stuckDays])

  if (loading) return <Skeleton />

  return (
    <div className="space-y-4">
      <Breadcrumbs items={['Центр управления', 'Жизненный цикл']} />
      <h1 className="text-xl font-semibold text-brand">Жизненный цикл материалов</h1>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="rounded border bg-white p-3 text-sm">
          Без просмотров N месяцев
          <input type="number" min={1} className="mt-1 w-full border px-2 py-1" value={unusedMonths} onChange={(e) => setUnusedMonths(Number(e.target.value) || 1)} />
        </label>
        <label className="rounded border bg-white p-3 text-sm">
          «Ожидающий утверждения» дольше X дней
          <input type="number" min={1} className="mt-1 w-full border px-2 py-1" value={stuckDays} onChange={(e) => setStuckDays(Number(e.target.value) || 1)} />
        </label>
      </div>
      <section className="rounded border bg-white p-3">
        <h2 className="mb-2 text-sm font-semibold">Прогноз заполнения диска</h2>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={diskForecast}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="gb" name="ГБ" stroke="#264F82" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold">Кандидаты на архивирование ({unused.length})</h2>
          <button type="button" className="rounded bg-accent px-3 py-1 text-sm text-white disabled:opacity-40" disabled={selected.length === 0} onClick={() => setConfirmOpen(true)}>
            Перевести в «ожидающий архивирования»
          </button>
        </div>
        {unused.length === 0 ? (
          <EmptyState title="Нет материалов без просмотров за выбранный период" />
        ) : (
          <div className="overflow-x-auto rounded border bg-white">
            <table className="data-table min-w-full text-left text-sm">
              <thead className="table-head text-[11px]">
                <tr>
                  <th />
                  <th>Название</th>
                  <th>Статус</th>
                  <th>Просмотры</th>
                  <th>Последний просмотр</th>
                </tr>
              </thead>
              <tbody>
                {unused.map((m) => (
                  <tr key={m.id} className="border-t">
                    <td>
                      <input
                        type="checkbox"
                        checked={selected.includes(m.id)}
                        onChange={(e) => setSelected((prev) => (e.target.checked ? [...prev, m.id] : prev.filter((id) => id !== m.id)))}
                        aria-label={`Выбрать ${m.title}`}
                      />
                    </td>
                    <td>{m.title}</td>
                    <td>{m.status}</td>
                    <td>{m.views}</td>
                    <td>{m.lastViewed ?? 'нет'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section>
        <h2 className="mb-2 text-sm font-semibold">Зависшие в утверждении ({stuck.length})</h2>
        {stuck.length === 0 ? (
          <EmptyState title="Нет зависших материалов" />
        ) : (
          <ul className="space-y-1 rounded border bg-white p-3 text-sm">
            {stuck.map((m) => (
              <li key={m.id}>
                {m.title} · добавлен {m.addedAt} · {daysSince(m.addedAt)} дн.
              </li>
            ))}
          </ul>
        )}
      </section>
      {confirmOpen ? (
        <Modal title="Подтверждение" onClose={() => setConfirmOpen(false)}>
          <p className="text-sm">Перевести выбранные материалы ({selected.length}) в статус «ожидающий архивирования»? В прототипе изменения не сохраняются.</p>
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" className="px-3 py-1 text-sm" onClick={() => setConfirmOpen(false)}>
              Отмена
            </button>
            <button
              type="button"
              className="rounded bg-accent px-3 py-1 text-sm text-white"
              onClick={() => {
                setConfirmOpen(false)
                toast(`Переведено материалов: ${selected.length} (демо)`)
                setSelected([])
              }}
            >
              Подтвердить
            </button>
          </div>
        </Modal>
      ) : null}
    </div>
  )
}
