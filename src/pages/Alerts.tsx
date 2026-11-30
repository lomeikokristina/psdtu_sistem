import { useMemo, useState } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { Skeleton } from '../components/Skeleton'
import { StatusBadge } from '../components/StatusBadge'
import { violations as seed } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'
import type { AlertLevel, AlertStatus, Violation } from '../types'

export function Alerts() {
  const { loading } = usePageLoad()
  const [items, setItems] = useState<Violation[]>(seed)
  const [level, setLevel] = useState<AlertLevel | ''>('')
  const [status, setStatus] = useState<AlertStatus | ''>('')
  const [modal, setModal] = useState<{ id: number; mode: 'work' | 'close' } | null>(null)
  const [comment, setComment] = useState('')

  const filtered = useMemo(() => items.filter((i) => (!level || i.level === level) && (!status || i.status === status)), [items, level, status])

  function apply() {
    if (!modal) return
    setItems((prev) =>
      prev.map((i) => (i.id === modal.id ? { ...i, status: modal.mode === 'work' ? 'в работе' : 'закрыто', comment: comment || i.comment } : i)),
    )
    setModal(null)
    setComment('')
  }

  if (loading) return <Skeleton />

  return (
    <div>
      <Breadcrumbs items={['Центр управления', 'Нарушения и оповещения']} />
      <h1 className="mb-3 text-xl font-semibold text-brand">Нарушения и оповещения</h1>
      <div className="mb-3 flex flex-wrap gap-2">
        <select className="border bg-white px-2 py-1 text-sm" value={level} onChange={(e) => setLevel(e.target.value as AlertLevel | '')} aria-label="Уровень">
          <option value="">Все уровни</option>
          <option value="критично">критично</option>
          <option value="предупреждение">предупреждение</option>
          <option value="информация">информация</option>
        </select>
        <select className="border bg-white px-2 py-1 text-sm" value={status} onChange={(e) => setStatus(e.target.value as AlertStatus | '')} aria-label="Статус">
          <option value="">Все статусы</option>
          <option value="новое">новое</option>
          <option value="в работе">в работе</option>
          <option value="закрыто">закрыто</option>
        </select>
      </div>
      {filtered.length === 0 ? (
        <EmptyState title="Нет оповещений" hint="Измените фильтр уровня или статуса." />
      ) : (
        <ul className="space-y-2">
          {filtered.map((item) => (
            <li key={item.id} className="rounded border border-neutral-300 bg-white p-3">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge tone={item.level === 'критично' ? 'red' : item.level === 'предупреждение' ? 'yellow' : 'blue'}>{item.level}</StatusBadge>
                <StatusBadge tone={item.status === 'закрыто' ? 'gray' : item.status === 'в работе' ? 'yellow' : 'green'}>{item.status}</StatusBadge>
                <h2 className="font-semibold">{item.title}</h2>
                <span className="ml-auto text-xs text-neutral-500">{item.createdAt}</span>
              </div>
              <p className="mt-1 text-sm">{item.description}</p>
              <p className="text-xs text-neutral-500">
                {item.userName}
                {item.materialTitle ? ` · ${item.materialTitle}` : ''}
              </p>
              {item.comment ? <p className="mt-1 text-sm italic text-neutral-600">Комментарий: {item.comment}</p> : null}
              <div className="mt-2 flex flex-wrap gap-2">
                {item.status === 'новое' ? (
                  <button type="button" className="rounded bg-brand px-3 py-1 text-sm text-white" onClick={() => { setComment(''); setModal({ id: item.id, mode: 'work' }) }}>
                    Принять в работу
                  </button>
                ) : null}
                {item.status !== 'закрыто' ? (
                  <button type="button" className="rounded bg-accent px-3 py-1 text-sm text-white" onClick={() => { setComment(item.comment ?? ''); setModal({ id: item.id, mode: 'close' }) }}>
                    Закрыть
                  </button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
      {modal ? (
        <Modal title={modal.mode === 'work' ? 'Принять в работу' : 'Закрыть оповещение'} onClose={() => setModal(null)}>
          <label className="block text-sm">
            Комментарий{modal.mode === 'close' ? ' (обязателен)' : ''}
            <textarea className="mt-1 w-full border p-2" rows={4} value={comment} onChange={(e) => setComment(e.target.value)} />
          </label>
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" className="px-3 py-1 text-sm" onClick={() => setModal(null)}>
              Отмена
            </button>
            <button
              type="button"
              className="rounded bg-brand px-3 py-1 text-sm text-white disabled:opacity-40"
              disabled={modal.mode === 'close' && !comment.trim()}
              onClick={apply}
            >
              {modal.mode === 'work' ? 'Принять' : 'Закрыть'}
            </button>
          </div>
        </Modal>
      ) : null}
    </div>
  )
}
