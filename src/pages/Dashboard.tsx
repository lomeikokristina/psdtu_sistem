import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { ResourceCard } from '../components/ResourceCard'
import { Skeleton } from '../components/Skeleton'
import { StatusBadge } from '../components/StatusBadge'
import { useFilters } from '../context/FilterContext'
import { useToast } from '../context/ToastContext'
import { branchActivity, dashboardStats, DISK, materials, monthlyActivity, violations } from '../data'
import { usePageLoad } from '../hooks/usePageLoad'
import { filterMaterials } from '../lib/filterMaterials'

function Metric({ title, value, hint }: { title: string; value: string; hint: string }) {
  return (
    <div className="rounded border border-neutral-300 bg-white p-3">
      <p className="text-xs uppercase text-neutral-500">{title}</p>
      <p className="text-2xl font-bold text-brand">{value}</p>
      <p className="text-xs text-neutral-500">{hint}</p>
    </div>
  )
}

export function Dashboard() {
  const { loading } = usePageLoad()
  const { filters } = useFilters()
  const toast = useToast()
  const stats = dashboardStats()
  const filtered = filterMaterials(materials, filters)
  const top = [...filtered].sort((a, b) => b.downloads - a.downloads).slice(0, 10)
  const alerts = violations.slice(0, 5)

  if (loading) return <Skeleton rows={8} />

  return (
    <div className="space-y-4">
      <Breadcrumbs items={['Центр управления', 'Дашборд']} />
      <h1 className="text-xl font-semibold text-brand">Сводка медиаархива ПСДТУ</h1>
      <p className="text-sm text-neutral-600">
        Филиал «Предприятие средств диспетчерского и технологического управления» РУП «Гродноэнерго». Период демонстрации: июнь 2026.
      </p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Metric title="Просмотров за период" value={String(stats.views)} hint="события журнала" />
        <Metric title="Скачиваний" value={String(stats.downloads)} hint="события журнала" />
        <Metric title="Активных нарушений" value={String(stats.activeAlerts)} hint="не закрытые" />
        <Metric title="Неиспользуемых материалов" value={String(stats.unused)} hint="без просмотров" />
        <div className="rounded border border-neutral-300 bg-white p-3">
          <p className="text-xs uppercase text-neutral-500">Диск</p>
          <p className="text-lg font-bold text-brand">
            {DISK.usedGb} ГБ из {DISK.totalGb} ГБ
          </p>
          <div className="mt-2 h-2 rounded bg-neutral-200">
            <div className="h-full rounded bg-accent" style={{ width: `${DISK.percent}%` }} />
          </div>
          <p className="mt-1 text-sm">{DISK.percent}%</p>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded border border-neutral-300 bg-white p-3">
          <h2 className="mb-2 text-sm font-semibold">Активность по месяцам 2026</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyActivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="views" name="просмотры" stroke="#264F82" />
                <Line type="monotone" dataKey="downloads" name="скачивания" stroke="#8DC63F" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="rounded border border-neutral-300 bg-white p-3">
          <h2 className="mb-2 text-sm font-semibold">Активность по филиалам</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchActivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="branch" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" name="события" fill="#264F82" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
      <section>
        <h2 className="mb-2 text-sm font-semibold">Топ-10 скачиваемых материалов</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {top.map((item) => (
            <ResourceCard key={item.id} item={item} onAction={toast} />
          ))}
        </div>
      </section>
      <section className="rounded border border-neutral-300 bg-white">
        <h2 className="border-b px-3 py-2 text-sm font-semibold">Последние оповещения</h2>
        <ul className="divide-y">
          {alerts.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-2 px-3 py-2 text-sm">
              <StatusBadge tone={a.level === 'критично' ? 'red' : a.level === 'предупреждение' ? 'yellow' : 'blue'}>{a.level}</StatusBadge>
              <span className="font-medium">{a.title}</span>
              <span className="text-neutral-500">{a.createdAt}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
