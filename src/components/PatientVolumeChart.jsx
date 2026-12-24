import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

// Average daily patient volume by period.
// `value` drives the slice angle; `display` is the figure shown to readers.
// `ink` is the label colour that stays legible on that slice.
const panels = [
  {
    id: 'opd',
    title: 'Average Daily OPD Volume',
    unit: 'patients / day',
    growth: 'Roughly 2× growth since Jul 2023',
    blurb: 'Average number of patients attended each day in the Out-Patient Department, from Jul 2023 to the present.',
    rows: [
      { period: 'Jul 2023 – Aug 2024', display: '120 – 150', value: 135, color: '#86efac', ink: '#0f172a' },
      { period: 'Sep 2024', display: '200', value: 200, color: '#4ade80', ink: '#0f172a' },
      { period: 'Oct 2024', display: '230', value: 230, color: '#22c55e', ink: '#0f172a' },
      { period: 'Nov 2024', display: '250', value: 250, color: '#16a34a', ink: '#0f172a' },
      { period: 'Dec 2024', display: '270', value: 270, color: '#15803d', ink: '#ffffff' },
      { period: 'Dec 2024 – Present', display: '280 – 300', value: 290, color: '#166534', ink: '#ffffff' }
    ]
  },
  {
    id: 'ipd',
    title: 'Average Daily IPD Volume',
    unit: 'patients / day',
    growth: 'Roughly 1.8× growth since Jul 2023',
    blurb: 'Average number of patients admitted to the in-patient wards each day, from Jul 2023 to the present.',
    rows: [
      { period: 'Jul 2023 – Jun 2024', display: '10 – 15', value: 12.5, color: '#4ade80', ink: '#0f172a' },
      { period: 'Aug 2024 – Present', display: '20 – 25', value: 22.5, color: '#15803d', ink: '#ffffff' }
    ]
  }
]

const COLUMN_HEIGHT = 170 // px height of the tallest column
const SIZE = 200
const CENTRE = SIZE / 2
const RADIUS = 92
const LABEL_RADIUS = RADIUS * 0.62

const pointAt = (radius, angle) => {
  const rad = ((angle - 90) * Math.PI) / 180
  return [CENTRE + radius * Math.cos(rad), CENTRE + radius * Math.sin(rad)]
}

const slicePath = (start, end) => {
  const [x1, y1] = pointAt(RADIUS, start)
  const [x2, y2] = pointAt(RADIUS, end)
  const largeArc = end - start > 180 ? 1 : 0
  return `M ${CENTRE} ${CENTRE} L ${x1} ${y1} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${x2} ${y2} Z`
}

// Walks the rows once, turning values into slice geometry and percentages.
const buildSlices = (rows) => {
  const total = rows.reduce((sum, row) => sum + row.value, 0)
  let angle = 0

  return rows.map((row) => {
    const sweep = (row.value / total) * 360
    const start = angle
    angle += sweep
    const [labelX, labelY] = pointAt(LABEL_RADIUS, start + sweep / 2)

    return {
      ...row,
      percent: (row.value / total) * 100,
      path: slicePath(start, angle),
      labelX,
      labelY
    }
  })
}

// `wide` lays the pie and the bars side by side; otherwise they stack.
const Panel = ({ panel, delay, wide = false }) => {
  const slices = buildSlices(panel.rows)
  const max = Math.max(...panel.rows.map((row) => row.value))

  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="p-6 sm:p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm"
    >
      <figcaption className="mb-6">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{panel.title}</h3>
        <p className="text-[11px] uppercase tracking-widest font-black text-slate-400 mt-1">{panel.unit}</p>
      </figcaption>

      <div className={wide ? 'sm:flex sm:items-center sm:gap-10' : ''}>
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          role="img"
          aria-label={`${panel.title} as a share of the period total. ${slices
            .map((s) => `${s.period}: ${s.percent.toFixed(1)} percent`)
            .join('. ')}`}
          className={`w-full max-w-[260px] mx-auto block ${wide ? 'sm:mx-0 sm:w-[240px] shrink-0' : ''}`}
        >
          {slices.map((slice) => (
            <g key={slice.period} className="group">
              <title>{`${slice.period}: ${slice.display} ${panel.unit}`}</title>
              <path
                d={slice.path}
                fill={slice.color}
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinejoin="round"
                className="transition-opacity duration-200 group-hover:opacity-80"
              />
              <text
                x={slice.labelX}
                y={slice.labelY}
                fill={slice.ink}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="11"
                fontWeight="800"
                className="pointer-events-none"
              >
                {slice.percent.toFixed(1)}%
              </text>
            </g>
          ))}
        </svg>

        {/* Columns double as the pie's legend: same colour, plus the real figure. */}
        <div className={`overflow-x-auto ${wide ? 'mt-8 sm:mt-0 flex-1' : 'mt-8'}`}>
          {/* Sized so six columns still fit a 390px phone; narrower than that scrolls. */}
          <div style={{ minWidth: `${Math.max(200, slices.length * 50)}px` }}>
            <ul className="flex items-end gap-2 sm:gap-3 border-b-2 border-slate-100">
              {slices.map((slice) => (
                <li
                  key={slice.period}
                  title={`${slice.period}: ${slice.display} ${panel.unit}`}
                  className="flex-1 flex flex-col items-center justify-end group"
                >
                  <span className="text-[10px] font-black text-slate-900 tabular-nums mb-1.5 whitespace-nowrap">
                    {slice.display}
                  </span>
                  <div
                    style={{ height: `${(slice.value / max) * COLUMN_HEIGHT}px`, backgroundColor: slice.color }}
                    className="w-full max-w-[64px] rounded-t-[4px] transition-opacity duration-200 group-hover:opacity-80"
                  />
                </li>
              ))}
            </ul>

            <ul className="flex gap-2 sm:gap-3 mt-2.5">
              {slices.map((slice) => (
                <li
                  key={slice.period}
                  className="flex-1 text-center text-[10px] font-bold text-slate-500 leading-tight"
                >
                  {slice.period}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="mt-7 pt-5 border-t border-slate-50 text-xs font-black uppercase tracking-widest text-primary-600 flex items-center gap-2">
        <TrendingUp size={14} strokeWidth={3} />
        {panel.growth}
      </p>
    </motion.figure>
  )
}

/**
 * `only` — 'opd' or 'ipd' to show a single department; omit for both panels.
 * `align` — 'center' matches the Hospital page header style, 'left' matches the
 *           section headings used on the OPD and IPD pages.
 */
const PatientVolumeChart = ({ only, align = 'center' }) => {
  const shown = only ? panels.filter((panel) => panel.id === only) : panels
  const single = shown.length === 1

  return (
    <div className={single ? 'mb-16' : 'max-w-5xl mx-auto mb-16'}>
      {align === 'left' ? (
        <div className="max-w-2xl mb-14 space-y-4">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900">Patient Volume Growth</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
            {single ? `Average daily ${only.toUpperCase()} footfall since Jul 2023` : 'Average daily footfall since Jul 2023'}
          </p>
        </div>
      ) : (
        <div className="text-center mb-10 space-y-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200">
            <TrendingUp size={13} strokeWidth={3} />
            Patient Volume Progression
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Growth in <span className="text-primary-600">Daily Footfall</span>
          </h2>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto">
            {single
              ? shown[0].blurb
              : 'Average number of patients attended each day in the Out-Patient and In-Patient Departments, from Jul 2023 to the present.'}
          </p>
        </div>
      )}

      {single ? (
        <div className="max-w-3xl">
          <Panel panel={shown[0]} delay={0} wide />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {shown.map((panel, i) => (
            <Panel key={panel.id} panel={panel} delay={i * 0.1} />
          ))}
        </div>
      )}
    </div>
  )
}

export default PatientVolumeChart
