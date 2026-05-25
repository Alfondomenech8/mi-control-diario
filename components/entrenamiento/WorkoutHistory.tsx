'use client'
import { useState } from 'react'
import { ChevronDown, ChevronUp, History } from 'lucide-react'
import { useWorkoutStore } from '@/store/workoutStore'
import { AnimatePresence, motion } from 'framer-motion'

function formatDateSpanish(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })
}

export default function WorkoutHistory() {
  const { history } = useWorkoutStore()
  const [open, setOpen] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (history.length === 0) return null

  return (
    <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="flex items-center gap-2">
          <History size={16} className="text-gray-400" />
          <span className="text-sm font-semibold text-gray-700">
            Historial ({history.length} {history.length === 1 ? 'sesión' : 'sesiones'})
          </span>
        </div>
        {open ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-gray-100"
          >
            <div className="divide-y divide-gray-50">
              {history.map(session => {
                const isExpanded = expandedId === session.id
                const pct = session.totalSets > 0
                  ? Math.round((session.completedSets / session.totalSets) * 100)
                  : 0
                return (
                  <div key={session.id}>
                    <button
                      className="w-full flex items-center justify-between px-4 py-3 text-left"
                      onClick={() => setExpandedId(isExpanded ? null : session.id)}
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{session.dayName}</p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {formatDateSpanish(session.date)} · {session.completedSets}/{session.totalSets} series · {pct}%
                        </p>
                      </div>
                      <div className={`text-xs font-bold px-2 py-1 rounded-full ${
                        pct === 100 ? 'bg-green-100 text-green-700' :
                        pct > 50 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-500'
                      }`}>
                        {pct}%
                      </div>
                    </button>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden px-4 pb-3"
                        >
                          <div className="space-y-1">
                            {session.exercises.map(ex => (
                              <div key={ex.id} className="flex items-center gap-2 py-1">
                                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                  ex.completed ? 'bg-green-500' :
                                  ex.started ? 'bg-yellow-400' : 'bg-gray-200'
                                }`} />
                                <span className="text-xs text-gray-600 truncate">{ex.ejercicio}</span>
                                <span className="ml-auto text-xs text-gray-400 flex-shrink-0">
                                  {ex.sets.filter(s => s.completed).length}/{ex.sets.length}
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
