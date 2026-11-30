export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="rounded border border-red-300 bg-red-50 px-6 py-8 text-center" role="alert">
      <p className="text-sm font-semibold text-red-800">Не удалось загрузить данные</p>
      <p className="mt-1 text-sm text-red-700">{message}</p>
      {onRetry ? (
        <button type="button" onClick={onRetry} className="mt-4 rounded bg-brand px-3 py-1.5 text-sm text-white hover:bg-brand-dark">
          Повторить
        </button>
      ) : null}
    </div>
  )
}
