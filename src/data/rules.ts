import type { ControlRule } from '../types'

export const controlRules: ControlRule[] = [
  { id: 1, name: 'Массовое скачивание', enabled: true, condition: 'Число скачиваний одним пользователем', threshold: 30, periodHours: 1, recipients: 'ИБ, администратор Гродноэнерго', channel: 'email' },
  { id: 2, name: 'Вход вне рабочих часов', enabled: true, condition: 'Успешный вход вне интервала 08:00–18:00', threshold: 1, periodHours: 24, recipients: 'Специалист по ИБ', channel: 'Telegram' },
  { id: 3, name: 'Ограниченный материал', enabled: true, condition: 'Обращение к материалу с персональным доступом', threshold: 1, periodHours: 1, recipients: 'ИБ, владелец материала', channel: 'email' },
  { id: 4, name: 'Истечение внешней ссылки', enabled: true, condition: 'Дней до истечения внешней ссылки', threshold: 3, periodHours: 24, recipients: 'Редактор, администратор', channel: 'email' },
  { id: 5, name: 'Простой материала', enabled: false, condition: 'Нет просмотров, месяцев', threshold: 6, periodHours: 720, recipients: 'Редактор', channel: 'email' },
  { id: 6, name: 'Заполнение диска', enabled: true, condition: 'Занято дискового пространства, %', threshold: 80, periodHours: 168, recipients: 'Администратор', channel: 'Telegram' },
]
