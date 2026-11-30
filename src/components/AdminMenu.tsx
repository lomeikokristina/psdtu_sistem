import { NavLink } from 'react-router-dom'
import { useRole } from '../context/RoleContext'
import { DISK } from '../data'
import { NAV_ITEMS } from '../nav'

export function AdminMenu({ onClose }: { onClose: () => void }) {
  const { role } = useRole()
  const items = NAV_ITEMS.filter((i) => i.roles.includes(role))
  return (
    <div className="absolute right-2 top-12 z-50 w-72 rounded border border-white/20 bg-brand-dark p-3 text-sm text-white shadow-xl">
      <p className="mb-2 font-semibold">Центр управления</p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} onClick={onClose} className="block rounded px-2 py-1 hover:bg-white/10">
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="mt-3 border-t border-white/20 pt-2 text-xs text-white/80">
        Использование дискового пространства
        <div className="mt-1 h-2 overflow-hidden rounded bg-white/20">
          <div className="h-full bg-accent" style={{ width: `${DISK.percent}%` }} />
        </div>
        <p className="mt-1">
          {DISK.percent}% · {DISK.usedGb} ГБ / {DISK.totalGb} ГБ
        </p>
      </div>
    </div>
  )
}
