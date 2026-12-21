import { useEffect, useState } from 'react'

export function useSubscription(subscribe, arg, initial = null) {
  const [result, setResult] = useState({ arg: undefined, data: null, error: null })

  useEffect(() => {
    if (arg === null || arg === undefined) return
    return subscribe(
      arg,
      (data) => setResult({ arg, data, error: null }),
      (err) => setResult({ arg, data: null, error: err.message }),
    )
  }, [subscribe, arg])

  const ready = result.arg === arg
  return {
    data: ready && result.data !== null ? result.data : initial,
    loading: arg !== null && arg !== undefined && !ready,
    error: ready ? result.error : null,
  }
}
