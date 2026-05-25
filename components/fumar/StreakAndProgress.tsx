'use client'
import { motion } from 'framer-motion'
import { useSmokingStore, TREATMENT_TOTAL_DAYS, START_TREATMENT_DAY } from '@/store/smokingStore'
import { Flame, Target } from 'lucide-react'

function getMotivation(streak: number): string {
  if (streak === 0) return 'Cada día es una oportunidad'
  if (streak === 1) return '¡Primer día libre! 💪'
  if (streak < 7) return `¡${streak} días, sigue así!`
  if (streak < 14) return '¡Una semana libre! 🌟'
  if (streak < 21) return '¡Dos semanas! Eres imparable'
  return '¡Increíble racha! 🏆'
}

export default function StreakAndProgress() {
  const { getSmokeStreak, getCurrentTreatmentDay } = useSmokingStore()
  const streak = getSmokeStreak()
  const treatmentDay = getCurrentTreatmentDay()

  const totalTreatmentDays = TREATMENT_TOTAL_DAYS - START_TREATMENT_DAY + 1  // 22 days
  const daysCompleted = treatmentDay >= START_TREATMENT_DAY
    ? treatmentDay - START_TREATMENT_DAY + 1
    : 0
  const treatmentPercent = Math.min(Math.round((daysCompleted / totalTreatmentDays) * 100), 100)

  return (
    <div className="space-y-3">
      {/* Streak hero */}
      <div className={`rounded-2xl border p-5 text-center ${
        streak > 0 ? 'bg-gradient-to-b from-orange-50 to-white border-orange-100' : 'bg-white border-gray-100'
      } shadow-sm`}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <Flame size={20} className={streak > 0 ? 'text-orange-500' : 'text-gray-300'} />
          <span className="text-sm font-semibold text-gray-500">Racha sin fumar</span>
        </div>
        <motion.p
          key={streak}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className={`text-6xl font-bold ${streak > 0 ? 'text-orange-500' : 'text-gray-300'}`}
        >
          {streak}
        </motion.p>
        <p className="text-base text-gray-500 mt-1">{streak === 1 ? 'día' : 'días'}</p>
        <p className="text-sm text-gray-400 mt-2">{getMotivation(streak)}</p>
      </div>

      {/* Treatment progress */}
      {treatmentDay > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target size={16} className="text-indigo-400" />
              <span className="text-sm font-semibold text-gray-700">Progreso tratamiento</span>
            </div>
            <span className="text-sm font-bold text-indigo-600">{treatmentPercent}%</span>
          </div>

          {/* Day markers */}
          <div className="relative">
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-indigo-500 rounded-full"
                animate={{ width: `${treatmentPercent}%` }}
                transition={{ type: 'spring', stiffness: 80, damping: 20 }}
              />
            </div>
          </div>

          <div className="flex justify-between text-xs text-gray-400">
            <span>Día {START_TREATMENT_DAY}</span>
            <span className="font-semibold text-indigo-600">Día {treatmentDay}</span>
            <span>Día {TREATMENT_TOTAL_DAYS}</span>
          </div>

          <p className="text-xs text-center text-gray-400">
            {TREATMENT_TOTAL_DAYS - treatmentDay} días restantes del tratamiento
          </p>
        </div>
      )}
    </div>
  )
}
