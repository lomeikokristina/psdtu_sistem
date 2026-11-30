import { useState } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Skeleton } from '../components/Skeleton'
import { StatusBadge } from '../components/StatusBadge'
import { useToast } from '../context/ToastContext'
import { reports as seed } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'
import type { ReportItem } from '../types'

const TEMPLATES = ['По филиалам', 'По пользователям', 'По инфостендам']
const SCHEDULES = ['', 'каждый понедельник 08:00', 'ежемесячно 1-го числа 07:00']

export function Reports() {
  const { loading } = usePageLoad()
  const toast = useToast()
  const [items, setItems] = useState<ReportItem[]>(seed)
  const [template, setTemplate] = useState(TEMPLATES[0])
  const [from, setFrom] = useState('2026-06-01')
  const [to, setTo] = useState('2026-06-22')
  const [format, setFormat] = useState<'PDF' | 'CSV'>('PDF')
  const [schedule, setSchedule] = useState('')

  function generate() {
    const id = Math.max(0, ...items.map((r) => r.id)) + 1
    const item: ReportItem = { id, template, period: `${from} — ${to}`, format, createdAt: '2026-06-22 10:45', status: 'формируется', schedule: schedule || undefined }
    setItems((prev) => [item, ...prev])
    window.setTimeout(() => {
      setItems((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'готов' } : r)))
      toast('Отчёт сформирован (демо)')
    }, 1500)
  }

  if (loading) return <Skeleton />

  return (
    <div className="space-y-4">
      <Breadcrumbs items={['Центр управления', 'Отчёты']} />
      <h1 className="text-xl font-semibold text-brand">Отчёты</h1>
      <section className="grid gap-3 rounded border border-neutral-300 bg-white p-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm">
          Шаблон
          <select className="mt-1 w-full border px-2 py-1" value={template} onChange={(e) => setTemplate(e.target.value)}>
            {TEMPLATES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          С
          <input type="date" className="mt-1 w-full border px-2 py-1" value={from} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label className="text-sm">
          По
          <input type="date" className="mt-1 w-full border px-2 py-1" value={to} onChange={(e) => setTo(e.target.value)} />
        </label>
        <label className="text-sm">
          Формат
          <select className="mt-1 w-full border px-2 py-1" value={format} onChange={(e) => setFormat(e.target.value as 'PDF' | 'CSV')}>
            <option>PDF</option>
            <option>CSV</option>
          </select>
        </label>
        <label className="text-sm">
          Расписание
          <select className="mt-1 w-full border px-2 py-1" value={schedule} onChange={(e) => setSchedule(e.target.value)}>
            {SCHEDULES.map((s) => (
              <option key={s || 'none'} value={s}>
                {s || 'без расписания (разово)'}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <button type="button" className="rounded bg-accent px-4 py-1.5 text-sm font-semibold text-white" onClick={generate}>
            Сформировать
          </button>
        </div>
      </section>
      <div className="overflow-x-auto rounded border border-neutral-300 bg-white">
        <table className="data-table min-w-full text-left text-sm">
          <thead className="table-head text-[11px]">
            <tr>
              <th>Шаблон</th>
              <th>Период</th>
              <th>Формат</th>
              <th>Создан</th>
              <th>Расписание</th>
              <th>Статус</th>
              <th>Инструменты</th>
            </tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.id} className="border-t">
                <td>{r.template}</td>
                <td>{r.period}</td>
                <td>{r.format}</td>
                <td>{r.createdAt}</td>
                <td>{r.schedule ?? '—'}</td>
                <td>
                  <StatusBadge tone={r.status === 'готов' ? 'green' : 'yellow'}>{r.status}</StatusBadge>
                </td>
                <td>
                  <button type="button" className="text-brand underline disabled:opacity-40" disabled={r.status !== 'готов'} onClick={() => toast('Скачивание недоступно в прототипе')}>
                    скачать
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
