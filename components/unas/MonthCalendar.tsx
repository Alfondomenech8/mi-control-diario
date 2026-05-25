'use client'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useNailStore } from '@/store/nailStore'
import { todayStr } from '@/lib/utils'

const MONTHS_ES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']
const DAY_LABELS = ['L','M','X','J','V','S','D']

function padDate(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`
}

// Returns 0=Mon, 1=Tue, ..., 6=Sun (Monday-first)
function getMonday1st(year: number, month: number): number {
  const day = new Date(year, month - 1, 1).getDay() // 0=Sun
  return day === 0 ? 6 : day - 1
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

export default function MonthCalendar() {
  const today = todayStr()
  const [y, m] = today.split('-').map(Number)
  const [viewYear, setViewYear] = useState(y)
  const [viewMonth, setViewMonth] = useState(m)

  const { getMonthEntries } = useNailStore()
  const entries = getMonthEntries(viewYear, viewMonth)
  const entryMap = Object.fromEntries(entries.map(e => [e.date, e]))

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const startOffset = getMonday1st(viewYear, viewMonth)

  function prevMonth() {
    if (viewMonth === 1) { setViewYear(v => v - 1); setViewMonth(12) }
    else setViewMonth(v => v - 1)
  }
  function nextMonth() {
    if (viewMonth === 12) { setViewYear(v => v + 1); setViewMonth(1) }
    else setViewMonth(v => v + 1)
  }

  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 active:scale-90 transition-transform">
          <ChevronLeft size={16} className="text-gray-600" />
        </button>
        <h3 className="font-bold text-gray-900">
          {MONTHS_ES[viewMonth - 1]} {viewYear}
        </h3>
        <button onClick={nextMonth} className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 active:scale-90 transition-transform">
          <ChevronRight size={16} className="text-gray-600" />
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 mb-2">
        {DAY_LABELS.map(d => (
          <div key={d} className="text-center text-xs font-bold text-gray-400 py-1">{d}</div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-y-1.5">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />
          const dateStr = padDate(viewYear, viewMonth, day)
          const entry = entryMap[dateStr]
          const isToday = dateStr === today
          const isFuture = dateStr > today

          let bg = 'bg-gray-100'
          let textColor = 'text-gray-300'

          if (entry?.intensity === 'no') { bg = 'bg-green-500'; textColor = 'text-white' }
          else if (entry?.intensity === 'un-poco') { bg = 'bg-yellow-400'; textColor = 'text-white' }
          else if (entry?.intensity === 'bastante') { bg = 'bg-red-500'; textColor = 'text-white' }
          else if (isFuture) { bg = 'bg-transparent'; textColor = 'text-gray-200' }

          return (
            <div key={dateStr} className="flex items-center justify-center">
              <div className={`
                w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold
                ${bg} ${textColor}
                ${isToday && !entry ? 'ring-2 ring-indigo-400' : ''}
                ${isToday && entry ? 'ring-2 ring-white/50' : ''}
                transition-all
              `}>
                {day}
              </div>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-gray-50">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-xs text-gray-400">Limpio</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="text-xs text-gray-400">Un poco</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-xs text-gray-400">Bastante</span>
        </div>
      </div>
    </div>
  )
}
