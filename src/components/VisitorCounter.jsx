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
    <div className="flex items-center gap-3">
      <Eye size={14} className="text-primary-500" />
      <span className="text-[10px] font-black uppercase tracking-[3px] text-slate-500">
        Visitors
      </span>
      <div className="flex gap-1">
        {digits.map((digit, i) => (
          <span
            key={i}
            className="w-6 h-7 bg-slate-800/80 border border-white/5 rounded-md flex items-center justify-center text-sm font-black text-white tabular-nums shadow-inner"
          >
            {digit}
          </span>
        ))}
      </div>
    </div>
  )
}

export default VisitorCounter
