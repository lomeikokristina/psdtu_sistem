import type { InfoStand } from '../types'

export const stands: InfoStand[] = [
  {
    id: 1, name: 'Инфостенд холл ПСДТУ', location: 'ул. Молодёжная, 2, холл 1 этажа', ip: '10.12.4.21',
    online: true, kioskMode: true, lastSync: '2026-06-22 10:18', localFiles: 18,
    playlist: [
      { materialTitle: 'Изображение на стенд ПСДТУ', durationSec: 20, inStorage: true, inLocalFolder: true },
      { materialTitle: 'Работники — диспетчерская', durationSec: 15, inStorage: true, inLocalFolder: true },
      { materialTitle: '9 мая', durationSec: 12, inStorage: true, inLocalFolder: false },
    ],
  },
  {
    id: 2, name: 'Инфостенд проходная ТЭЦ-2', location: 'филиал «Гродненская ТЭЦ-2»', ip: '10.12.8.14',
    online: true, kioskMode: true, lastSync: '2026-06-22 09:02', localFiles: 12,
    playlist: [
      { materialTitle: 'Турбинный цех ТЭЦ-2', durationSec: 18, inStorage: true, inLocalFolder: true },
      { materialTitle: 'Обучение персонала по ОТ', durationSec: 25, inStorage: true, inLocalFolder: true },
      { materialTitle: '3 июля', durationSec: 10, inStorage: true, inLocalFolder: true },
    ],
  },
  {
    id: 3, name: 'Инфостенд диспетчерская ГрЭС', location: 'филиал «Гродненские электрические сети»', ip: '10.12.16.7',
    online: false, kioskMode: false, lastSync: '2026-06-19 16:41', localFiles: 9,
    playlist: [
      { materialTitle: 'ЛЭП 110 кВ', durationSec: 16, inStorage: true, inLocalFolder: true },
      { materialTitle: 'Схема сети 10 кВ', durationSec: 30, inStorage: true, inLocalFolder: false },
    ],
  },
  {
    id: 4, name: 'Инфостенд холл тепловых сетей', location: 'филиал «Гродненские тепловые сети»', ip: '10.12.20.3',
    online: true, kioskMode: true, lastSync: '2026-06-22 08:55', localFiles: 11,
    playlist: [
      { materialTitle: 'Теплотрасса центральная', durationSec: 14, inStorage: true, inLocalFolder: true },
      { materialTitle: '8 марта', durationSec: 10, inStorage: true, inLocalFolder: true },
      { materialTitle: 'Макет стенда без описания', durationSec: 12, inStorage: false, inLocalFolder: true },
    ],
  },
]
