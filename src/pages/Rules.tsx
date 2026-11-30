import { useState } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Modal } from '../components/Modal'
import { Skeleton } from '../components/Skeleton'
import { StatusBadge } from '../components/StatusBadge'
import { useToast } from '../context/ToastContext'
import { controlRules } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'
import type { Channel, ControlRule } from '../types'

type Draft = Omit<ControlRule, 'id'>

const EMPTY: Draft = { name: '', enabled: true, condition: '', threshold: 1, periodHours: 24, recipients: '', channel: 'email' }

export function Rules() {
  const { loading } = usePageLoad()
  const toast = useToast()
  const [rules, setRules] = useState<ControlRule[]>(controlRules)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [draft, setDraft] = useState<Draft | null>(null)

  function openNew() {
    setEditingId(null)
    setDraft(EMPTY)
  }

  function openEdit(rule: ControlRule) {
    const { id, ...rest } = rule
    setEditingId(id)
    setDraft(rest)
  }

  function save() {
    if (!draft || !draft.name.trim()) return
    if (editingId === null) {
      const id = Math.max(0, ...rules.map((r) => r.id)) + 1
      setRules((prev) => [...prev, { id, ...draft }])
      toast('Правило создано')
    } else {
      setRules((prev) => prev.map((r) => (r.id === editingId ? { id: r.id, ...draft } : r)))
      toast('Правило сохранено')
    }
    setDraft(null)
  }

  if (loading) return <Skeleton />

  return (
    <div>
      <Breadcrumbs items={['Центр управления', 'Правила контроля']} />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-semibold text-brand">Правила контроля</h1>
        <button type="button" className="rounded bg-accent px-3 py-1.5 text-sm font-semibold text-white" onClick={openNew}>
          Создать правило
        </button>
      </div>
      <div className="overflow-x-auto rounded border border-neutral-300 bg-white">
        <table className="data-table min-w-full text-left text-sm">
          <thead className="table-head text-[11px]">
            <tr>
              <th>Вкл.</th>
              <th>Правило</th>
              <th>Условие</th>
              <th>Порог</th>
              <th>Период, ч</th>
              <th>Получатели</th>
              <th>Канал</th>
              <th>Инструменты</th>
            </tr>
          </thead>
          <tbody>
            {rules.map((r) => (
              <tr key={r.id} className="border-t">
                <td>
                  <input
                    type="checkbox"
                    checked={r.enabled}
                    aria-label={`Включить правило ${r.name}`}
                    onChange={(e) => setRules((prev) => prev.map((x) => (x.id === r.id ? { ...x, enabled: e.target.checked } : x)))}
                  />
                </td>
                <td className="font-medium">
                  {r.name} {!r.enabled ? <StatusBadge tone="gray">выкл</StatusBadge> : null}
                </td>
                <td>{r.condition}</td>
                <td>{r.threshold}</td>
                <td>{r.periodHours}</td>
                <td>{r.recipients}</td>
                <td>{r.channel}</td>
                <td>
                  <button type="button" className="text-brand underline" onClick={() => openEdit(r)}>
                    редактировать
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {draft ? (
        <Modal title={editingId === null ? 'Новое правило' : 'Редактирование правила'} onClose={() => setDraft(null)}>
          <div className="space-y-3 text-sm">
            <label className="block">
              Название
              <input className="mt-1 w-full border px-2 py-1" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </label>
            <label className="block">
              Условие
              <input className="mt-1 w-full border px-2 py-1" value={draft.condition} onChange={(e) => setDraft({ ...draft, condition: e.target.value })} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                Порог
                <input type="number" min={1} className="mt-1 w-full border px-2 py-1" value={draft.threshold} onChange={(e) => setDraft({ ...draft, threshold: Number(e.target.value) || 1 })} />
              </label>
              <label className="block">
                Период, часов
                <input type="number" min={1} className="mt-1 w-full border px-2 py-1" value={draft.periodHours} onChange={(e) => setDraft({ ...draft, periodHours: Number(e.target.value) || 1 })} />
              </label>
            </div>
            <label className="block">
              Получатели
              <input className="mt-1 w-full border px-2 py-1" value={draft.recipients} onChange={(e) => setDraft({ ...draft, recipients: e.target.value })} />
            </label>
            <label className="block">
              Канал оповещения
              <select className="mt-1 w-full border px-2 py-1" value={draft.channel} onChange={(e) => setDraft({ ...draft, channel: e.target.value as Channel })}>
                <option value="email">email</option>
                <option value="Telegram">Telegram</option>
              </select>
            </label>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button type="button" className="px-3 py-1 text-sm" onClick={() => setDraft(null)}>
              Отмена
            </button>
            <button type="button" className="rounded bg-brand px-3 py-1 text-sm text-white disabled:opacity-40" disabled={!draft.name.trim()} onClick={save}>
              Сохранить
            </button>
          </div>
        </Modal>
      ) : null}
    </div>
  )
}
