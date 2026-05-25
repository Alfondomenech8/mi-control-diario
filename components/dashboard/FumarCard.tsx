'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Pill, Flame } from 'lucide-react'
import { useSmokingStore } from '@/store/smokingStore'
import ProgressBar from './ProgressBar'

export default function FumarCard() {
  const { startDate, getTodayEntry, getCurrentTreatmentDay, getSmokeStreak } = useSmokingStore()
  const entry = getTodayEntry()
  const treatmentDay = getCurrentTreatmentDay()
  const streak = getSmokeStreak()

  if (!startDate) {
    return (
      <Link href="/fumar">
        <motion.div
          whileTap={{ scale: 0.98 }}
          className="rounded-3xl bg-white border-2 border-dashed border-violet-100 p-5 flex flex-col items-center justify-center gap-3 min-h-[160px]"
        >
          <div className="p-3 bg-violet-50 rounded-2xl">
            <Pill size={28} className="text-violet-400" />
          </div>
          <div className="text-center">
            <p className="font-bold text-gray-700">Tratamiento no iniciado</p>
            <p className="text-xs text-gray-400 mt-1">Toca para empezar</p>
          </div>
        </motion.div>
      </Link>
    )
  }

  const pillsTaken = entry?.pillsTaken.filter(Boolean).length ?? 0
  const pillsTotal = entry?.pillsTaken.length ?? 0
  const pillProgress = pillsTotal > 0 ? pillsTaken / pillsTotal : 0
  const allPills = pillsTaken === pillsTotal && pillsTotal > 0
  const fumado = entry?.fumado ?? false
  const cigarrillos = entry?.cigarrillos ?? 0

  return (
    <Link href="/fumar">
      <motion.div
        whileTap={{ scale: 0.98 }}
        className={`rounded-3xl border p-5 space-y-3 shadow-sm transition-colors duration-300 ${
          allPills && !fumado
            ? 'bg-gradient-to-br from-violet-50 to-purple-50 border-violet-200'
            : fumado
            ? 'bg-gradient-to-br from-red-50 to-orange-50 border-red-200'
            : 'bg-white border-violet-100'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${allPills ? 'bg-violet-100' : 'bg-violet-50'}`}>
              <Pill size={18} className="text-violet-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">Tratamiento</p>
              {treatmentDay > 0 && (
                <p className="text-xs text-gray-400">Día {treatmentDay}</p>
              )}
            </div>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1 bg-orange-50 rounded-full px-2.5 py-1">
              <Flame size={12} className="text-orange-500" />
              <span className="text-xs font-bold text-orange-600">{streak}d</span>
            </div>
          )}
        </div>

        {/* Pills metric */}
        <div>
          <div className="flex items-baseline gap-1">
            <span className={`text-4xl font-black ${allPills ? 'text-violet-600' : 'text-violet-500'}`}>
              {pillsTaken}
            </span>
            <span className="text-lg text-gray-400 font-medium">/{pillsTotal} 💊</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            {fumado
              ? `⚠️ ${cigarrillos} ${cigarrillos === 1 ? 'cigarro' : 'cigarros'} hoy`
              : '🚭 Sin fumar hoy'}
          </p>
        </div>

        <ProgressBar value={pillProgress} color={allPills ? 'bg-violet-500' : 'bg-violet-400'} />

        <div className={`w-full py-2.5 rounded-2xl text-center text-sm font-bold ${
          allPills && !fumado
            ? 'bg-violet-100 text-violet-700'
            : fumado
            ? 'bg-red-100 text-red-700'
            : 'bg-violet-50 text-violet-700'
        }`}>
          {allPills && !fumado
            ? '✓ ¡Perfecto hoy!'
            : fumado
            ? `${cigarrillos} cigarro${cigarrillos !== 1 ? 's' : ''} registrado`
            : pillsTotal === 0 ? 'Ver tratamiento' : `${pillsTotal - pillsTaken} pastillas pendientes`}
        </div>
      </motion.div>
    </Link>
  )
}
