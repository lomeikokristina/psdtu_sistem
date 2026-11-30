import type { ReportItem } from '../types'

export const reports: ReportItem[] = [
  { id: 1, template: 'По филиалам', period: 'июнь 2026', format: 'PDF', createdAt: '2026-06-22 09:40', status: 'готов' },
  { id: 2, template: 'По пользователям', period: '01.06.2026 — 22.06.2026', format: 'CSV', createdAt: '2026-06-21 15:12', status: 'готов' },
  { id: 3, template: 'По инфостендам', period: 'июнь 2026', format: 'PDF', createdAt: '2026-06-18 11:05', status: 'готов', schedule: 'каждый понедельник 08:00' },
]
