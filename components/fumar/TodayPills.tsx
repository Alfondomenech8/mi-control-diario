'use client'
import { motion } from 'framer-motion'
import { useSmokingStore, TREATMENT_TOTAL_DAYS, START_TREATMENT_DAY } from '@/store/smokingStore'
import PillCircle from './PillCircle'
import { todayStr } from '@/lib/utils'

const SIZE = 120
const STROKE = 10
const R = (SIZE - STROKE) / 2
const CIRC = 2 * Math.PI * R

export default function TodayPills() {
  const { getTodayEntry, getCurrentTreatmentDay, togglePill } = useSmokingStore()

  const today = todayStr()
  const entry = getTodayEntry()
  const treatmentDay = getCurrentTreatmentDay()

  if (!entry || treatmentDay < 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
        <p className="text-gray-400 text-sm">
          {treatmentDay > TREATMENT_TOTAL_DAYS
            ? '🎉 ¡Tratamiento completado!'
            : 'Tratamiento no iniciado'}
        </p>
      </div>
    )
  }

  const totalPills = entry.pillsTaken.length
  const takenCount = entry.pillsTaken.filter(Boolean).length
  const allTaken = takenCount === totalPills
  const progress = totalPills > 0 ? takenCount / totalPills : 0
  const daysRemaining = TREATMENT_TOTAL_DAYS - treatmentDay
  const dashOffset = CIRC * (1 - progress)

  return (
    <div className={`rounded-2xl border shadow-sm overflow-hidden transition-colors duration-300 ${
      allTaken ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'
    }`}>
      <div className="p-4 space-y-4">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              💊 Día {treatmentDay} del tratamiento
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              {daysRemaining > 0 ? `${daysRemaining} días restantes` : '¡Último día!'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">progreso total</p>
            <p className="text-sm font-bold text-indigo-600">
              {Math.round(((treatmentDay - START_TREATMENT_DAY) / (TREATMENT_TOTAL_DAYS - START_TREATMENT_DAY)) * 100)}%
            </p>
          </div>
        </div>

        {/* Circular progress + pills row */}
        <div className="flex items-center gap-4">
          {/* SVG Ring */}
          <div className="flex-shrink-0">
            <svg width={SIZE} height={SIZE} className="-rotate-90">
              <circle
                cx={SIZE / 2} cy={SIZE / 2} r={R}
                fill="none"
                stroke="#e5e7eb"
                strokeWidth={STROKE}
              />
              <motion.circle
                cx={SIZE / 2} cy={SIZE / 2} r={R}
                fill="none"
                stroke={allTaken ? '#22c55e' : '#6366f1'}
                strokeWidth={STROKE}
                strokeLinecap="round"
                strokeDasharray={CIRC}
                initial={{ strokeDashoffset: CIRC }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ type: 'spring', stiffness: 80, damping: 20 }}
              />
            </svg>
            <div
              className="flex flex-col items-center justify-center"
              style={{ marginTop: -SIZE, height: SIZE, pointerEvents: 'none' }}
            >
              <motion.span
                key={takenCount}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                className={`text-2xl font-bold ${allTaken ? 'text-green-600' : 'text-indigo-600'}`}
              >
                {takenCount}/{totalPills}
              </motion.span>
              <span className="text-xs text-gray-400">pastillas</span>
            </div>
          </div>

          {/* Pill circles */}
          <div className="flex-1">
            <div className="flex flex-wrap gap-2">
              {entry.pillsTaken.map((taken, i) => (
                <PillCircle
                  key={i}
                  index={i}
                  taken={taken}
                  onToggle={() => togglePill(today, i)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Completion banner */}
        {allTaken && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 py-2.5 bg-green-100 rounded-xl"
          >
            <span className="text-lg">🎉</span>
            <span className="text-sm font-bold text-green-700">¡Pastillas de hoy completadas!</span>
          </motion.div>
        )}
      </div>
    </div>
  )
}
