'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useSmokingStore } from '@/store/smokingStore'
import { AnxietyLevel } from '@/types'
import { todayStr } from '@/lib/utils'

const ANXIETY_OPTIONS: { value: NonNullable<AnxietyLevel>; label: string; emoji: string; active: string; bg: string }[] = [
  { value: 'baja',  label: 'Baja',  emoji: '😌', active: 'bg-green-500 text-white',  bg: 'bg-green-50 text-green-700' },
  { value: 'media', label: 'Media', emoji: '😤', active: 'bg-yellow-400 text-white', bg: 'bg-yellow-50 text-yellow-700' },
  { value: 'alta',  label: 'Alta',  emoji: '😰', active: 'bg-red-500 text-white',    bg: 'bg-red-50 text-red-600' },
]

export default function SmokingLog() {
  const { getTodayEntry, setFumado, setCigarrillos, setAnsiedad } = useSmokingStore()
  const today = todayStr()
  const entry = getTodayEntry()

  if (!entry) return null

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-4">
      <h3 className="font-bold text-gray-900">Registro del día</h3>

      {/* ¿Fumaste? */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-500">¿Fumaste hoy?</p>
        <div className="grid grid-cols-2 gap-3">
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => setFumado(today, false)}
            className={`py-4 rounded-2xl font-bold text-sm transition-all ${
              !entry.fumado
                ? 'bg-green-500 text-white shadow-sm'
                : 'bg-green-50 text-green-700'
            }`}
          >
            <span className="block text-2xl mb-1">🚭</span>
            No fumé
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => setFumado(today, true)}
            className={`py-4 rounded-2xl font-bold text-sm transition-all ${
              entry.fumado
                ? 'bg-red-500 text-white shadow-sm'
                : 'bg-red-50 text-red-600'
            }`}
          >
            <span className="block text-2xl mb-1">🚬</span>
            Sí fumé
          </motion.button>
        </div>
      </div>

      {/* Cigarette counter */}
      <AnimatePresence>
        {entry.fumado && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-2 pt-1">
              <p className="text-sm font-medium text-gray-500">¿Cuántos cigarrillos?</p>
              <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-3">
                <button
                  onClick={() => setCigarrillos(today, Math.max(0, entry.cigarrillos - 1))}
                  className="w-12 h-12 rounded-full bg-white border border-gray-200 text-2xl font-bold text-gray-600 active:scale-90 transition-transform shadow-sm flex items-center justify-center"
                >
                  −
                </button>
                <motion.div
                  key={entry.cigarrillos}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-center"
                >
                  <span className="text-4xl font-bold text-red-500">{entry.cigarrillos}</span>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {entry.cigarrillos === 1 ? 'cigarrillo' : 'cigarrillos'}
                  </p>
                </motion.div>
                <button
                  onClick={() => setCigarrillos(today, entry.cigarrillos + 1)}
                  className="w-12 h-12 rounded-full bg-red-100 text-red-600 text-2xl font-bold active:scale-90 transition-transform shadow-sm flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Anxiety */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-500">Nivel de ansiedad hoy</p>
        <div className="flex gap-2">
          {ANXIETY_OPTIONS.map(opt => (
            <motion.button
              key={opt.value}
              whileTap={{ scale: 0.92 }}
              onClick={() => setAnsiedad(today, entry.ansiedad === opt.value ? null : opt.value)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-3 rounded-xl font-semibold text-xs transition-all ${
                entry.ansiedad === opt.value ? opt.active : opt.bg
              }`}
            >
              <span className="text-xl">{opt.emoji}</span>
              <span>{opt.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
