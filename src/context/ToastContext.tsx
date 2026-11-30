import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

const ToastContext = createContext<(message: string) => void>(() => undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)
  const show = useCallback((text: string) => {
    setMessage(text)
    window.setTimeout(() => setMessage(null), 2800)
  }, [])
  return (
    <ToastContext.Provider value={show}>
      {children}
      {message ? (
        <div
          role="status"
          className="fixed bottom-16 left-1/2 z-[80] max-w-md -translate-x-1/2 rounded bg-brand px-4 py-2 text-sm text-white shadow-lg"
        >
          {message}
        </div>
      ) : null}
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
