'use client'
import { useState } from 'react'
import { ChevronDown, ChevronUp, BarChart2 } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useSmokingStore } from '@/store/smokingStore'

function shortDay(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('es-ES', { weekday: 'narrow' })
}

function shortDate(dateStr: string): string {
  const [, m, d] = dateStr.split('-').map(Number)
  return `${d}/${m}`
}

const ANXIETY_EMOJI: Record<string, string> = {
  baja: '😌', media: '😤', alta: '😰',
}

export default function WeeklySmokingChart() {
  const { getLastDays, startDate } = useSmokingStore()
  const [open, setOpen] = useState(false)

  if (!startDate) return null
  const days = getLastDays(7).reverse()
  if (days.length === 0) return null

  const totalCigs = days.reduce((s, d) => s + d.cigarrillos, 0)
  const smokeDays = days.filter(d => d.fumado).length
  const cleanDays = days.filter(d => !d.fumado && d.pillsTaken.length > 0).length

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="flex items-center gap-2">
          <BarChart2 size={16} className="text-indigo-400" />
          <span className="text-sm font-semibold text-gray-700">Resumen semanal</span>
        </div>
        {open ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-gray-50"
          >
            <div className="p-4 space-y-4">
              {/* Day tiles */}
              <div className="flex gap-1.5">
                {days.map(day => {
                  const pillsDone = day.pillsTaken.filter(Boolean).length
                  const pillsTotal = day.pillsTaken.length
                  const allPills = pillsDone === pillsTotal && pillsTotal > 0
                  return (
                    <div key={day.date} className={`flex-1 rounded-xl p-2 text-center space-y-1 ${
                      day.fumado ? 'bg-red-50' : allPills ? 'bg-green-50' : 'bg-gray-50'
                    }`}>
                      <p className="text-[10px] font-bold text-gray-400">{shortDay(day.date)}</p>
                      <p className="text-[10px] text-gray-300">{shortDate(day.date)}</p>
                      {/* Pills */}
                      <p className={`text-[10px] font-semibold ${allPills ? 'text-green-600' : 'text-gray-400'}`}>
                        {pillsDone}/{pillsTotal}💊
                      </p>
                      {/* Smoke status */}
                      <div className="text-sm">
                        {day.fumado
                          ? <span>{day.cigarrillos}🚬</span>
                          : pillsTotal > 0 ? <span>🚭</span> : <span className="text-gray-200">—</span>
                        }
                      </div>
                      {/* Anxiety */}
                      {day.ansiedad && (
                        <div className="text-sm">{ANXIETY_EMOJI[day.ansiedad]}</div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Week stats */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-green-50 rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-green-700">{cleanDays}</p>
                  <p className="text-[10px] text-green-600">días sin fumar</p>
                </div>
                <div className={`rounded-xl p-3 text-center ${smokeDays > 0 ? 'bg-red-50' : 'bg-gray-50'}`}>
                  <p className={`text-xl font-bold ${smokeDays > 0 ? 'text-red-500' : 'text-gray-300'}`}>{totalCigs}</p>
                  <p className={`text-[10px] ${smokeDays > 0 ? 'text-red-400' : 'text-gray-300'}`}>cigarrillos</p>
                </div>
                <div className="bg-indigo-50 rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-indigo-700">{days.length}</p>
                  <p className="text-[10px] text-indigo-500">días registrados</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
