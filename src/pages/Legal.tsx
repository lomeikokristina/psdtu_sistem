import { useMemo, useState } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Skeleton'
import { StatusBadge } from '../components/StatusBadge'
import { materials } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'
import type { Material } from '../types'

const TODAY = '2026-06-22'

function daysLeft(date: string): number {
  return Math.floor((new Date(date).getTime() - new Date(TODAY).getTime()) / 86400000)
}

function licenseState(m: Material): { label: string; tone: 'red' | 'yellow' | 'green' } {
  const left = daysLeft(m.licenseUntil)
  if (left < 0) return { label: 'просрочена', tone: 'red' }
  if (left <= 30) return { label: `истекает (${left} дн.)`, tone: 'yellow' }
  return { label: 'действует', tone: 'green' }
}

export function Legal() {
  const { loading } = usePageLoad()
  const [onlyProblems, setOnlyProblems] = useState(false)
  const rows = useMemo(() => materials.filter((m) => !onlyProblems || licenseState(m).tone !== 'green' || m.personConsent === false), [onlyProblems])

  if (loading) return <Skeleton rows={8} />

  return (
    <div>
      <Breadcrumbs items={['Центр управления', 'Правовой контроль']} />
      <h1 className="mb-3 text-xl font-semibold text-brand">Правовой контроль</h1>
      <label className="mb-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={onlyProblems} onChange={(e) => setOnlyProblems(e.target.checked)} />
        Показывать только проблемные (просрочена / истекает лицензия, нет согласия)
      </label>
      {rows.length === 0 ? (
        <EmptyState title="Проблемных материалов нет" />
      ) : (
        <div className="overflow-x-auto rounded border border-neutral-300 bg-white">
          <table className="data-table min-w-full text-left text-sm">
            <thead className="table-head text-[11px]">
              <tr>
                <th>№</th>
                <th>Материал</th>
                <th>Правообладатель</th>
                <th>Срок лицензии</th>
                <th>Лицензия</th>
                <th>Согласие на изображение человека</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => {
                const s = licenseState(m)
                return (
                  <tr key={m.id} className="border-t">
                    <td>{m.id}</td>
                    <td>{m.title}</td>
                    <td>{m.rightsHolder}</td>
                    <td>{m.licenseUntil}</td>
                    <td>
                      <StatusBadge tone={s.tone}>{s.label}</StatusBadge>
                    </td>
                    <td>
                      {m.personConsent === null ? (
                        <span className="text-neutral-400">не применимо</span>
                      ) : m.personConsent ? (
                        <StatusBadge tone="green">есть</StatusBadge>
                      ) : (
                        <StatusBadge tone="red">нет</StatusBadge>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
