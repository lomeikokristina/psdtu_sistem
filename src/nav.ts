import type { NavItem, Role } from './types'

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Администратор',
  editor: 'Редактор',
  security: 'Специалист по ИБ',
  manager: 'Руководитель',
  viewer: 'Зритель',
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Дашборд', roles: ['admin', 'editor', 'security', 'manager', 'viewer'] },
  { to: '/journal', label: 'Журнал', roles: ['admin', 'editor', 'security'] },
  { to: '/alerts', label: 'Нарушения', roles: ['admin', 'security'] },
  { to: '/stands', label: 'Инфостенды', roles: ['admin', 'editor'] },
  { to: '/lifecycle', label: 'Жизненный цикл', roles: ['admin', 'editor'] },
  { to: '/legal', label: 'Правовой контроль', roles: ['admin', 'editor'] },
  { to: '/quality', label: 'Качество данных', roles: ['admin', 'editor'] },
  { to: '/rules', label: 'Правила', roles: ['admin', 'security'] },
  { to: '/reports', label: 'Отчёты', roles: ['admin', 'editor', 'manager'] },
  { to: '/settings', label: 'Настройки', roles: ['admin'] },
]

export function canAccess(role: Role, path: string): boolean {
  const item = NAV_ITEMS.find((n) => n.to === path)
  if (!item) return true
  return item.roles.includes(role)
}
