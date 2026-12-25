import React, { useEffect, useState } from 'react'
import { Eye } from 'lucide-react'

const VisitorCounter = () => {
  const [count, setCount] = useState(null)

  useEffect(() => {
    let cancelled = false

    fetch('/api/counter.php', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (!cancelled && typeof data?.count === 'number') {
          setCount(data.count)
        }
      })
      .catch(() => {
        // Counter is decorative — stay silent and render nothing if it fails.
      })

    return () => {
      cancelled = true
    }
  }, [])

  if (count === null) return null

  const digits = String(count).padStart(6, '0').split('')

  return (
    <div className="flex items-center gap-2.5">
      <Eye size={14} className="text-emerald-300" />
      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200/75">
        Visitors
      </span>
      <div className="flex gap-1">
        {digits.map((digit, i) => (
          <span
            key={i}
            className="w-5 h-6 bg-white/10 border border-white/15 flex items-center justify-center font-mono text-xs font-semibold text-white tabular-nums"
          >
            {digit}
          </span>
        ))}
      </div>
    </div>
  )
}

export default VisitorCounter
