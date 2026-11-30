import { Breadcrumbs } from '../components/Breadcrumbs'
import { Skeleton } from '../components/Skeleton'
import { groups, users } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'
import { ROLE_LABELS } from '../nav'
import type { Role } from '../types'

const ROLE_DESC: Record<Role, string> = {
  admin: 'Полный доступ: пользователи, правила, настройки, все разделы.',
  editor: 'Журнал, инфостенды, жизненный цикл, правовой контроль, качество, отчёты.',
  security: 'Журнал, нарушения, правила контроля.',
  manager: 'Дашборд и отчёты.',
  viewer: 'Только дашборд.',
}

export function Settings() {
  const { loading } = usePageLoad()
  if (loading) return <Skeleton rows={8} />

  return (
    <div className="space-y-5">
      <Breadcrumbs items={['Центр управления', 'Настройки и роли']} />
      <h1 className="text-xl font-semibold text-brand">Настройки и роли</h1>
      <section>
        <h2 className="mb-2 text-sm font-semibold">Роли подсистемы (RBAC)</h2>
        <div className="overflow-x-auto rounded border border-neutral-300 bg-white">
          <table className="data-table min-w-full text-left text-sm">
            <thead className="table-head text-[11px]">
              <tr>
                <th>Роль</th>
                <th>Доступные разделы</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(ROLE_LABELS) as Role[]).map((r) => (
                <tr key={r} className="border-t">
                  <td className="font-medium">{ROLE_LABELS[r]}</td>
                  <td>{ROLE_DESC[r]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 className="mb-2 text-sm font-semibold">Группы пользователей</h2>
        <div className="overflow-x-auto rounded border border-neutral-300 bg-white">
          <table className="data-table min-w-full text-left text-sm">
            <thead className="table-head text-[11px]">
              <tr>
                <th>№</th>
                <th>Группа</th>
                <th>Пользователи</th>
                <th>Родительская группа</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((g) => (
                <tr key={g.id} className="border-t">
                  <td>{g.id}</td>
                  <td>{g.name}</td>
                  <td>{g.usersCount}</td>
                  <td>{g.parent || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 className="mb-2 text-sm font-semibold">Пользователи</h2>
        <div className="overflow-x-auto rounded border border-neutral-300 bg-white">
          <table className="data-table min-w-full text-left text-sm">
            <thead className="table-head text-[11px]">
              <tr>
                <th>Имя пользователя</th>
                <th>Группа</th>
                <th>Создан</th>
                <th>Статус</th>
                <th>Последний вход</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t">
                  <td>{u.username}</td>
                  <td>{u.group}</td>
                  <td>{u.created}</td>
                  <td>{u.status}</td>
                  <td>{u.lastLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
