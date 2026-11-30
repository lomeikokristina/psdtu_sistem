import type { UsageAction, UsageEvent } from '../types'
import { materials } from './materials'
import { users } from './users'

const actions: UsageAction[] = ['просмотр', 'скачивание', 'добавление в коллекцию', 'внешний доступ', 'смена статуса']
const ips = ['10.10.2.14', '10.12.4.21', '10.12.8.3', '10.12.16.7', '185.70.11.8', '10.12.20.3']

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export const events: UsageEvent[] = Array.from({ length: 64 }, (_, i) => {
  const user = users[i % users.length]
  const material = materials[i % materials.length]
  const day = (i % 22) + 1
  const night = i % 13 === 0
  const hour = night ? 22 + (i % 3) : 8 + (i % 9)
  const minute = (i * 11) % 60
  return {
    id: i + 1,
    datetime: `2026-06-${pad(day)} ${pad(hour % 24)}:${pad(minute)}`,
    userId: user.id,
    userName: user.fullName,
    group: user.group,
    materialId: material.id,
    materialTitle: material.title,
    action: actions[i % actions.length],
    ip: ips[i % ips.length],
  }
})
