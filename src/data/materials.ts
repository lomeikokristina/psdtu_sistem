import type { Material, MaterialStatus, MediaType } from '../types'

const statuses: MaterialStatus[] = [
  'активный',
  'ожидающий утверждения',
  'ожидающий описания',
  'ожидающий архивирования',
  'архивный',
  'активный',
  'в ожидании повторного рецензирования',
  'на повторном рецензировании',
]
const types: MediaType[] = ['фотография', 'фотография', 'документ', 'видео', 'аудио']
const formats = ['WEBP', 'JPG', 'PNG', 'PDF', 'MP4'] as const

const P = 'филиал «ПСДТУ»'
const R = 'РУП «Гродноэнерго»'
const T2 = 'филиал «Гродненская ТЭЦ-2»'
const ES = 'филиал «Гродненские электрические сети»'
const TS = 'филиал «Гродненские тепловые сети»'

const seeds: Array<{ title: string; category: string; owner: string }> = [
  { title: 'Работники', category: 'Персонал', owner: P },
  { title: 'Работники — диспетчерская', category: 'Персонал', owner: P },
  { title: 'Работники — смена ТЭЦ-2', category: 'Персонал', owner: T2 },
  { title: 'Работники офиса', category: 'Персонал', owner: R },
  { title: 'Работники лаборатории', category: 'Персонал', owner: P },
  { title: '9 мая', category: 'События', owner: R },
  { title: '3 июля', category: 'События', owner: R },
  { title: 'Рождество', category: 'Общественная деятельность и увлечения', owner: R },
  { title: '8 марта', category: 'Социальные вопросы', owner: R },
  { title: 'Тестовая коллекция — плакат', category: 'Корпоративные СМИ', owner: P },
  { title: 'Тестовая коллекция — 2026', category: 'Корпоративные СМИ', owner: P },
  { title: 'Тестовая коллекция — щит', category: 'Корпоративные СМИ', owner: P },
  { title: 'Изображение на стенд ПСДТУ', category: 'Материалы общего назначения', owner: P },
  { title: 'Гродно, вид на Неман', category: 'Объекты', owner: P },
  { title: 'Оборудование РЗА', category: 'Оборудование и техника', owner: P },
  { title: 'Щит диспетчерского управления', category: 'Оборудование и техника', owner: P },
  { title: 'Турбинный цех ТЭЦ-2', category: 'Объекты', owner: T2 },
  { title: 'ЛЭП 110 кВ', category: 'Уровни напряжения', owner: ES },
  { title: 'Подстанция 110/10 кВ', category: 'Уровни напряжения', owner: ES },
  { title: 'Теплотрасса центральная', category: 'Объекты', owner: TS },
  { title: 'Бригада по ремонту КЛ', category: 'Бригады', owner: ES },
  { title: 'Инструкция пользователя архива', category: 'Виды текстовых материалов', owner: R },
  { title: 'Режим работы приёмного пункта', category: 'Виды текстовых материалов', owner: P },
  { title: 'Корпоративная газета, июнь 2026', category: 'Корпоративные СМИ', owner: R },
  { title: 'Субботник на ГЭС', category: 'Общественная деятельность и увлечения', owner: R },
  { title: 'День энергетика', category: 'События', owner: R },
  { title: 'Паспорт объекта «Молодёжная, 2»', category: 'Виды текстовых материалов', owner: P },
  { title: 'Архив фото 2018, склад', category: 'Методы сохранения истории', owner: P },
  { title: 'Публикация в областной газете', category: 'Материалы об энергосистеме из республиканских областных и местных', owner: R },
  { title: 'Схема сети 10 кВ', category: 'Уровни напряжения', owner: ES },
  { title: 'Котельная микрорайона', category: 'Объекты', owner: TS },
  { title: 'Обучение персонала по ОТ', category: 'Персонал', owner: T2 },
  { title: 'Видеообход ОРУ', category: 'Оборудование и техника', owner: ES },
  { title: 'Аудиозапись планёрки', category: 'Виды текстовых материалов', owner: P },
  { title: 'Праздничная открытка 9 мая', category: 'События', owner: R },
  { title: 'Праздничная открытка 8 марта (дубль)', category: 'Социальные вопросы', owner: R },
  { title: 'Работники — дубль файла', category: 'Персонал', owner: P },
  { title: 'Макет стенда без описания', category: 'Материалы общего назначения', owner: P },
  { title: 'Скан договора лицензии', category: 'Виды текстовых материалов', owner: R },
  { title: 'Фото с согласия сотрудников', category: 'Отдельные типы фотографий', owner: P },
]

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export const materials: Material[] = seeds.map((seed, i) => {
  const format = formats[i % formats.length]
  const type: MediaType = format === 'PDF' ? 'документ' : format === 'MP4' ? 'видео' : types[i % types.length]
  const day = (i % 20) + 1
  const lastViewed = i % 7 === 0 ? null : `2026-0${i % 5 === 0 ? 1 : 6}-${pad(day)}`
  const hashBase = i === 36 ? 0 : i === 35 ? 8 : i
  return {
    id: i + 1,
    title: seed.title,
    format,
    type,
    category: seed.category,
    status: i === 37 ? 'ожидающий описания' : i % 11 === 0 ? 'ожидающий утверждения' : statuses[i % statuses.length],
    owner: seed.owner,
    views: i % 7 === 0 ? 0 : 40 - i,
    downloads: Math.max(0, 28 - i),
    lastViewed,
    addedAt: `2026-06-${pad(day)}`,
    fileHash: `sha256-${String(hashBase).padStart(4, '0')}a7c`,
    sizeMb: Math.round((2 + (i % 18) * 1.4) * 10) / 10,
    hasMetadata: i !== 37 && i !== 22 && i !== 33,
    rightsHolder: i % 4 === 0 ? R : i % 4 === 1 ? P : 'авторский коллектив',
    licenseUntil: i % 9 === 0 ? '2026-05-31' : i % 9 === 1 ? '2026-07-15' : '2027-12-31',
    personConsent: type === 'фотография' ? i % 6 !== 0 : null,
    similar: i === 36 ? 'Работники' : '',
  }
})
