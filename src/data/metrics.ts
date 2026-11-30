import { events } from './events'
import { materials } from './materials'
import { violations } from './violations'

export const DISK = { usedGb: 226.5, totalGb: 511.1, percent: 44 }

export const monthlyActivity = [
  { month: 'янв', views: 420, downloads: 90 },
  { month: 'фев', views: 380, downloads: 70 },
  { month: 'мар', views: 510, downloads: 120 },
  { month: 'апр', views: 470, downloads: 110 },
  { month: 'май', views: 640, downloads: 180 },
  { month: 'июн', views: 720, downloads: 210 },
]

export const branchActivity = [
  { branch: 'ПСДТУ', value: 186 },
  { branch: 'ТЭЦ-2', value: 142 },
  { branch: 'Эл. сети', value: 128 },
  { branch: 'Тепл. сети', value: 96 },
  { branch: 'РУП', value: 171 },
]

export const diskForecast = [
  { month: 'янв 26', gb: 198 },
  { month: 'мар 26', gb: 210 },
  { month: 'май 26', gb: 221 },
  { month: 'июн 26', gb: 226.5 },
  { month: 'авг 26', gb: 241 },
  { month: 'окт 26', gb: 255 },
  { month: 'дек 26', gb: 268 },
  { month: 'мар 27', gb: 292 },
  { month: 'июн 27', gb: 318 },
]

export function dashboardStats() {
  const views = events.filter((e) => e.action === 'просмотр').length
  const downloads = events.filter((e) => e.action === 'скачивание').length
  const activeAlerts = violations.filter((v) => v.status !== 'закрыто').length
  const unused = materials.filter((m) => m.views === 0 || !m.lastViewed).length
  return { views, downloads, activeAlerts, unused }
}
