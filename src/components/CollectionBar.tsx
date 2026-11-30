import { useFilters, DEFAULT_COLLECTION } from '../context/FilterContext'
import { materials } from '../data'

export function CollectionBar() {
  const { filters } = useFilters()
  const count =
    filters.collection && filters.collection !== DEFAULT_COLLECTION
      ? materials.filter((m) => m.category === filters.collection).length
      : materials.length
  const word = count === 1 ? 'элемент' : count > 1 && count < 5 ? 'элемента' : 'элементов'
  return (
    <footer className="flex flex-wrap items-center gap-4 bg-footer px-3 py-2 text-xs text-white">
      <div>
        <p className="opacity-80">текущая коллекция:</p>
        <p className="font-semibold uppercase">{filters.collection}</p>
        <p className="opacity-80">
          {count} {word}
        </p>
      </div>
      <label className="ml-auto flex items-center gap-2">
        Действия
        <select className="bg-neutral-700 px-2 py-1" defaultValue="" aria-label="Действия с коллекцией">
          <option value="" disabled>
            Действия...
          </option>
          <option>Добавить в коллекцию</option>
          <option>Скрыть миниатюры</option>
        </select>
      </label>
    </footer>
  )
}
