import {
  BarChart3,
  FolderOpen,
  Home,
  Layers,
  Menu,
  Monitor,
  RefreshCw,
  Scale,
  ScrollText,
  Search,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  Upload,
  User,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useRole } from '../context/RoleContext'
import { useToast } from '../context/ToastContext'
import { violations } from '../data'
import { NAV_ITEMS, ROLE_LABELS } from '../nav'
import type { Role } from '../types'
import { AdminMenu } from './AdminMenu'

const ICONS: Record<string, typeof Home> = {
  '/': Home,
  '/journal': ScrollText,
  '/alerts': ShieldAlert,
  '/stands': Monitor,
  '/lifecycle': RefreshCw,
  '/legal': Scale,
  '/quality': Search,
  '/rules': SlidersHorizontal,
  '/reports': BarChart3,
  '/settings': Settings,
}

function RoleSelect({ className }: { className: string }) {
  const { role, setRole } = useRole()
  return (
    <select className={className} value={role} onChange={(e) => setRole(e.target.value as Role)} aria-label="Переключить демо-роль">
      {(Object.keys(ROLE_LABELS) as Role[]).map((r) => (
        <option key={r} value={r}>
          {ROLE_LABELS[r]}
        </option>
      ))}
    </select>
  )
}

export function Header({ onToggleLeft, onToggleRight }: { onToggleLeft: () => void; onToggleRight: () => void }) {
  const { role } = useRole()
  const toast = useToast()
  const [adminOpen, setAdminOpen] = useState(false)
  const visible = NAV_ITEMS.filter((i) => i.roles.includes(role))
  const unread = violations.filter((v) => v.status === 'новое').length

  return (
    <header className="relative z-40 flex flex-wrap items-center gap-2 bg-brand px-3 py-2 text-white">
      <div className="flex items-center gap-2 pr-3">
        <span className="text-xl font-bold tracking-tight">
          <span className="text-logo">ГРОДНО</span>ЭНЕРГО
        </span>
        <span className="hidden text-[10px] leading-tight text-white/80 sm:block">
          филиал ПСДТУ
          <br />
          медиаархив
        </span>
      </div>
      <nav className="hidden min-w-0 flex-1 flex-wrap items-center gap-1 lg:flex" aria-label="Основная навигация">
        {visible.map((item) => {
          const Icon = ICONS[item.to] ?? FolderOpen
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `inline-flex items-center gap-1 rounded px-2 py-1 text-[12px] hover:bg-white/10 ${isActive ? 'bg-white/15' : ''}`}
            >
              <Icon size={14} aria-hidden="true" />
              {item.label}
            </NavLink>
          )
        })}
      </nav>
      <div className="relative ml-auto flex items-center gap-2">
        <label className="hidden items-center gap-1 text-[11px] sm:flex">
          <span className="text-white/80">Роль</span>
          <RoleSelect className="rounded bg-brand-dark px-2 py-1 text-xs text-white" />
        </label>
        <button
          type="button"
          className="hidden items-center gap-1 rounded bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover md:inline-flex"
          onClick={() => toast('Загрузка файлов недоступна в прототипе')}
        >
          <Upload size={14} aria-hidden="true" />
          ЗАГРУЗИТЬ
        </button>
        <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15" aria-label={`Уведомления, ${unread} новых`}>
          <User size={16} />
          <span className="absolute -right-1 -top-1 rounded-full bg-red-600 px-1 text-[10px] font-bold">{unread}</span>
        </span>
        <button type="button" className="lg:hidden" aria-label="Дерево обзора" onClick={onToggleLeft}>
          <Layers size={20} />
        </button>
        <button type="button" className="xl:hidden" aria-label="Фильтры поиска" onClick={onToggleRight}>
          <Search size={20} />
        </button>
        <button type="button" aria-label="Центр управления" aria-expanded={adminOpen} onClick={() => setAdminOpen((v) => !v)}>
          <Menu size={22} />
        </button>
        {adminOpen ? <AdminMenu onClose={() => setAdminOpen(false)} /> : null}
      </div>
      <div className="flex w-full items-center gap-2 sm:hidden">
        <RoleSelect className="w-full rounded bg-brand-dark px-2 py-1 text-xs text-white" />
      </div>
    </header>
  )
}
