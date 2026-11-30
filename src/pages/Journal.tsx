import { useMemo, useState } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { EmptyState } from '../components/EmptyState'
import { Pagination } from '../components/Pagination'
import { Skeleton } from '../components/Skeleton'
import { events, users } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'
import { paginate } from '../lib/filterMaterials'
import type { UsageAction, UsageEvent } from '../types'

const ACTIONS: Array<UsageAction | ''> = ['', 'просмотр', 'скачивание', 'добавление в коллекцию', 'внешний доступ', 'смена статуса']

type SortKey = keyof Pick<UsageEvent, 'datetime' | 'userName' | 'group' | 'materialTitle' | 'action' | 'ip'>

export function Journal() {
  const { loading } = usePageLoad()
  const [query, setQuery] = useState('')
  const [action, setAction] = useState<UsageAction | ''>('')
  const [userId, setUserId] = useState('')
  const [branch, setBranch] = useState('')
  const [from, setFrom] = useState('2026-06-01')
  const [to, setTo] = useState('2026-06-22')
  const [sortKey, setSortKey] = useState<SortKey>('datetime')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(15)

  const branches = Array.from(new Set(events.map((e) => e.group)))

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    const list = events.filter((e) => {
      const day = e.datetime.slice(0, 10)
      if (from && day < from) return false
      if (to && day > to) return false
      if (action && e.action !== action) return false
      if (userId && String(e.userId) !== userId) return false
      if (branch && e.group !== branch) return false
      if (q && !`${e.userName} ${e.materialTitle} ${e.ip}`.toLowerCase().includes(q)) return false
      return true
    })
    return [...list].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      const cmp = av < bv ? -1 : av > bv ? 1 : 0
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [query, action, userId, branch, from, to, sortKey, sortDir])

  const rows = paginate(filtered, page, pageSize)

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  function exportCsv() {
    const header = 'Дата;Пользователь;Группа;Материал;Действие;IP'
    const body = filtered.map((e) => [e.datetime, e.userName, e.group, e.materialTitle, e.action, e.ip].join(';')).join('\n')
    const blob = new Blob(['\uFEFF' + header + '\n' + body], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'journal-june-2026.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (loading) return <Skeleton rows={10} />

  const th = (key: SortKey, label: string) => (
    <th>
      <button type="button" className="uppercase" onClick={() => toggleSort(key)}>
        {label}
        {sortKey === key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : ''}
      </button>
    </th>
  )

  return (
    <div>
      <Breadcrumbs items={['Центр управления', 'Журнал использования']} />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-semibold text-brand">Журнал использования</h1>
        <button type="button" className="rounded bg-accent px-3 py-1.5 text-sm font-semibold text-white" onClick={exportCsv}>
          Экспорт CSV
        </button>
      </div>
      <div className="mb-3 grid gap-2 rounded border border-neutral-300 bg-white p-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm">
          С
          <input type="date" className="mt-1 w-full border px-2 py-1" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1) }} />
        </label>
        <label className="text-sm">
          По
          <input type="date" className="mt-1 w-full border px-2 py-1" value={to} onChange={(e) => { setTo(e.target.value); setPage(1) }} />
        </label>
        <label className="text-sm">
          Филиал / группа
          <select className="mt-1 w-full border px-2 py-1" value={branch} onChange={(e) => { setBranch(e.target.value); setPage(1) }}>
            <option value="">Все</option>
            {branches.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Действие
          <select className="mt-1 w-full border px-2 py-1" value={action} onChange={(e) => { setAction(e.target.value as UsageAction | ''); setPage(1) }}>
            {ACTIONS.map((a) => (
              <option key={a || 'all'} value={a}>
                {a || 'Все'}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Пользователь
          <select className="mt-1 w-full border px-2 py-1" value={userId} onChange={(e) => { setUserId(e.target.value); setPage(1) }}>
            <option value="">Все</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.fullName}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Поиск
          <input className="mt-1 w-full border px-2 py-1" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} placeholder="материал, IP, имя" />
        </label>
      </div>
      {filtered.length === 0 ? (
        <EmptyState title="События не найдены" hint="Измените период или фильтры." />
      ) : (
        <>
          <div className="overflow-x-auto rounded border border-neutral-300 bg-white">
            <table className="data-table min-w-full text-left text-sm">
              <thead className="table-head text-[11px]">
                <tr>
                  {th('datetime', 'Дата и время')}
                  {th('userName', 'Пользователь')}
                  {th('group', 'Группа / филиал')}
                  {th('materialTitle', 'Материал')}
                  {th('action', 'Действие')}
                  {th('ip', 'IP')}
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr key={e.id} className="border-t">
                    <td className="whitespace-nowrap">{e.datetime}</td>
                    <td>{e.userName}</td>
                    <td>{e.group}</td>
                    <td>{e.materialTitle}</td>
                    <td>{e.action}</td>
                    <td>{e.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} pageSize={pageSize} total={filtered.length} onPage={setPage} onPageSize={(s) => { setPageSize(s); setPage(1) }} />
        </>
      )}
    </div>
  )
}
