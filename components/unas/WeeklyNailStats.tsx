'use client'
import { useNailStore } from '@/store/nailStore'
import { NailReason } from '@/types'
import { todayStr } from '@/lib/utils'

const REASON_LABELS: Record<NailReason, string> = {
  'estrés': 'Estrés',
  'aburrimiento': 'Aburrimiento',
  'ansiedad': 'Ansiedad',
  'costumbre': 'Costumbre',
  'otro': 'Otro',
}

function getLast7Dates(): string[] {
  const today = todayStr()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today + 'T00:00:00')
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().split('T')[0]
  })
}

function shortLabel(dateStr: string): string {
  const parts = dateStr.split('-')
  const d = parts[2] ?? ''
  return d.replace(/^0/, '')
}

export default function WeeklyNailStats() {
  const { getEntry } = useNailStore()
  const dates = getLast7Dates()
  const today = todayStr()

  const limpios = dates.filter(d => getEntry(d)?.intensity === 'no').length
  const unPoco  = dates.filter(d => getEntry(d)?.intensity === 'un-poco').length
  const bastante = dates.filter(d => getEntry(d)?.intensity === 'bastante').length

  // Most frequent reason this week
  const allReasons = dates.flatMap(d => getEntry(d)?.reasons ?? [])
  const reasonCounts: Partial<Record<NailReason, number>> = {}
  for (const r of allReasons) reasonCounts[r] = (reasonCounts[r] ?? 0) + 1
  const topReason = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1])[0]?.[0] as NailReason | undefined

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
      <p className="text-sm font-bold text-gray-700">Últimos 7 días</p>

      {/* 7-day strip */}
      <div className="flex gap-1">
        {dates.map(date => {
          const entry = getEntry(date)
          const isToday = date === today
          const bg =
            entry?.intensity === 'no'       ? 'bg-green-500' :
            entry?.intensity === 'un-poco'  ? 'bg-yellow-400' :
            entry?.intensity === 'bastante' ? 'bg-red-500' :
            date > today                    ? 'bg-transparent' : 'bg-gray-100'

          return (
            <div key={date} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[10px] text-gray-400">{shortLabel(date)}</span>
              <div className={`
                w-7 h-7 rounded-full ${bg}
                ${isToday ? 'ring-2 ring-indigo-400' : ''}
              `} />
            </div>
          )
        })}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-green-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-black text-green-600">{limpios}</p>
          <p className="text-[10px] text-green-500">Limpios</p>
        </div>
        <div className="bg-yellow-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-black text-yellow-500">{unPoco}</p>
          <p className="text-[10px] text-yellow-500">Un poco</p>
        </div>
        <div className="bg-red-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-black text-red-500">{bastante}</p>
          <p className="text-[10px] text-red-400">Bastante</p>
        </div>
      </div>

      {/* Top reason */}
      {topReason && (
        <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-xl">
          <span className="text-xs text-gray-500">Motivo más frecuente:</span>
          <span className="text-xs font-bold text-indigo-600">{REASON_LABELS[topReason]}</span>
        </div>
      )}
    </div>
  )
}
