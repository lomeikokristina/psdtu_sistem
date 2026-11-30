export function Skeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Загрузка">
      <div className="h-8 w-1/3 animate-pulse rounded bg-neutral-300" />
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-10 animate-pulse rounded bg-neutral-300" />
      ))}
    </div>
  )
}
