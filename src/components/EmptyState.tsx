export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="rounded border border-dashed border-neutral-400 bg-white px-6 py-12 text-center">
      <p className="text-sm font-semibold text-neutral-700">{title}</p>
      {hint ? <p className="mt-1 text-sm text-neutral-500">{hint}</p> : null}
    </div>
  )
}
