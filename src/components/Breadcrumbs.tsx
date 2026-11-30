export function Breadcrumbs({ items }: { items: string[] }) {
  return (
    <nav aria-label="Навигационная цепочка" className="mb-3">
      <ol className="inline-flex flex-wrap items-center gap-1 rounded-md bg-[#d9d9d9] px-3 py-1 text-sm text-neutral-700">
        {items.map((item, i) => (
          <li key={item} className="flex items-center gap-1">
            {i > 0 ? <span aria-hidden="true">›</span> : null}
            <span className={i === items.length - 1 ? 'font-semibold' : ''}>{item}</span>
          </li>
        ))}
      </ol>
    </nav>
  )
}
