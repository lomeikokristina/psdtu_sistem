import type { User, UserGroup } from '../types'

const mk = (
  id: number,
  username: string,
  group: string,
  email: string,
  created: string,
  lastLogin: string,
  fullName = username,
): User => ({ id, username, fullName, group, email, created, status: 'УТВЕРЖДЕНО', lastLogin })

export const users: User[] = [
  mk(1, 'SuperAdmin', 'Главный администратор системы', 'admin@energo.grodno.by', '18 мар 2026', '22 июня 26 @ 10:32'),
  mk(2, 'администратор Гродноэнерго', 'Администраторы', 'archive@energo.grodno.by', '18 июня 2026', '19 июня 26 @ 08:16'),
  mk(3, 'пользователь Гродненские электрические сети', 'филиал «Гродненские электрические сети»', 'ges@energo.grodno.by', '18 мар 2026', '26 июня 26 @ 14:31'),
  mk(4, 'пользователь РУП Гродноэнерго', 'РУП «Гродноэнерго»', 'rup@energo.grodno.by', '22 июня 2026', '22 июня 26 @ 09:05', 'пользователь РУП «Гродноэнерго»'),
  mk(5, 'пользователь филиала Гродненская ТЭЦ-2', 'филиал «Гродненская ТЭЦ-2»', 'tec2@energo.grodno.by', '18 мар 2026', '19 июня 26 @ 14:15'),
  mk(6, 'пользователь филиала Гродненские тепловые сети', 'филиал «Гродненские тепловые сети»', 'gts@energo.grodno.by', '18 июня 2026', '18 июня 26 @ 16:44'),
  mk(7, 'пользователь филиала ПСДТУ', 'филиал «Предприятие средств диспетчерского и технологического управления (ПСДТУ)»', 'psdtu@energo.grodno.by', '18 июня 2026', '18 июня 26 @ 16:44'),
]

export const groups: UserGroup[] = [
  { id: 1, name: 'Администраторы', usersCount: 1, parent: 'Главный администратор системы' },
  { id: 3, name: 'Главный администратор системы', usersCount: 1, parent: '' },
  { id: 2, name: 'обычные пользователи', usersCount: 0, parent: '' },
  { id: 44, name: 'РУП «Гродноэнерго»', usersCount: 1, parent: '' },
  { id: 29, name: 'филиал «Гродненская ТЭЦ-2»', usersCount: 1, parent: '' },
  { id: 32, name: 'филиал «Гродненские тепловые сети»', usersCount: 1, parent: '' },
  { id: 50, name: 'филиал «Гродненские электрические сети»', usersCount: 1, parent: '' },
  { id: 51, name: 'филиал «Предприятие средств диспетчерского и технологического управления (ПСДТУ)»', usersCount: 1, parent: '' },
]
