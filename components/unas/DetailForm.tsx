'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { NailMoment, NailReason } from '@/types'
import { useNailStore } from '@/store/nailStore'
import { todayStr } from '@/lib/utils'

const MOMENTS: { value: NailMoment; label: string; emoji: string }[] = [
  { value: 'mañana',      label: 'Mañana',      emoji: '🌅' },
  { value: 'tarde',       label: 'Tarde',       emoji: '☀️' },
  { value: 'noche',       label: 'Noche',       emoji: '🌙' },
  { value: 'todo-el-día', label: 'Todo el día', emoji: '🔁' },
]

const REASONS: { value: NailReason; label: string; emoji: string }[] = [
  { value: 'estrés',       label: 'Estrés',       emoji: '😰' },
  { value: 'aburrimiento', label: 'Aburrimiento', emoji: '😴' },
  { value: 'ansiedad',     label: 'Ansiedad',     emoji: '😬' },
  { value: 'costumbre',    label: 'Costumbre',    emoji: '🔄' },
  { value: 'otro',         label: 'Otro',         emoji: '❓' },
]

export default function DetailForm() {
  const { getToday, toggleMoment, toggleReason, setNotas } = useNailStore()
  const today = todayStr()
  const entry = getToday()

  return (
    <AnimatePresence>
      {entry.intensity !== null && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="overflow-hidden"
        >
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-4">
            {/* Momento */}
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">¿Cuándo?</p>
              <div className="flex flex-wrap gap-2">
                {MOMENTS.map(m => {
                  const active = entry.moments.includes(m.value)
                  return (
                    <motion.button
                      key={m.value}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => toggleMoment(today, m.value)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold transition-all ${
                        active
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <span>{m.emoji}</span>
                      <span>{m.label}</span>
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Motivo — only show if intensity is not 'no' */}
            {entry.intensity !== 'no' && (
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">¿Por qué?</p>
                <div className="flex flex-wrap gap-2">
                  {REASONS.map(r => {
                    const active = entry.reasons.includes(r.value)
                    return (
                      <motion.button
                        key={r.value}
                        whileTap={{ scale: 0.92 }}
                        onClick={() => toggleReason(today, r.value)}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold transition-all ${
                          active
                            ? 'bg-red-500 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        <span>{r.emoji}</span>
                        <span>{r.label}</span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Notas */}
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Notas (opcional)</p>
              <textarea
                value={entry.notas}
                onChange={e => setNotas(today, e.target.value)}
                placeholder="¿Qué estabas haciendo? ¿Cómo te sentías?"
                rows={2}
                className="w-full rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-300 resize-none"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
