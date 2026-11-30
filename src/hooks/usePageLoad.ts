import { useEffect, useState } from 'react'

export function usePageLoad(delay = 420) {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    setLoading(true)
    const t = window.setTimeout(() => setLoading(false), delay)
    return () => window.clearTimeout(t)
  }, [delay])
  return { loading }
}
