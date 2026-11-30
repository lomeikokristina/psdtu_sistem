const SIZES = [15, 30, 60, 0] as const

export function Pagination({
  page,
  pageSize,
  total,
  onPage,
  onPageSize,
}: {
  page: number
  pageSize: number
  total: number
  onPage: (p: number) => void
  onPageSize: (s: number) => void
}) {
  const size = pageSize === 0 ? total || 1 : pageSize
  const pages = Math.max(1, Math.ceil(total / size))
  const safePage = Math.min(page, pages)
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
      <p>
        Показано: {total === 0 ? 0 : (safePage - 1) * size + 1}–{Math.min(safePage * size, total)} из {total}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span>Показать:</span>
        {SIZES.map((s) => (
          <button key={s} type="button" className={`underline ${pageSize === s ? 'font-bold text-brand' : 'text-brand'}`} onClick={() => onPageSize(s)}>
            {s === 0 ? 'Все' : s}
          </button>
        ))}
        <button type="button" className="rounded border px-2 py-0.5 disabled:opacity-40" disabled={safePage <= 1} onClick={() => onPage(safePage - 1)}>
          Назад
        </button>
        <span>
          {safePage} / {pages}
        </span>
        <button type="button" className="rounded border px-2 py-0.5 disabled:opacity-40" disabled={safePage >= pages} onClick={() => onPage(safePage + 1)}>
          Вперёд
        </button>
      </div>
    </div>
  )
}
