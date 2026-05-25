'use client'
import { motion } from 'framer-motion'
import { useNailStore } from '@/store/nailStore'

const LEVELS = [
  { min: 0,  emoji: '🌱', color: 'from-gray-50 to-white',         text: 'text-gray-400',   msg: 'Empieza hoy' },
  { min: 1,  emoji: '🌿', color: 'from-green-50 to-white',        text: 'text-green-600',  msg: '¡Vas muy bien!' },
  { min: 7,  emoji: '🌳', color: 'from-green-100 to-white',       text: 'text-green-700',  msg: '¡Una semana libre!' },
  { min: 14, emoji: '🏆', color: 'from-emerald-100 to-white',     text: 'text-emerald-700', msg: '¡Dos semanas! Imparable' },
  { min: 30, emoji: '👑', color: 'from-amber-100 to-white',       text: 'text-amber-700',  msg: '¡Un mes! Eres increíble' },
]

function getLevel(streak: number) {
  return [...LEVELS].reverse().find(l => streak >= l.min) ?? LEVELS[0]
}

export default function StreakHero() {
  const { getStreak, getBestStreak, getToday } = useNailStore()
  const streak = getStreak()
  const best = getBestStreak()
  const today = getToday()
  const level = getLevel(streak)
  const logged = today.intensity !== null

  return (
    <div className={`rounded-2xl border border-gray-100 shadow-sm bg-gradient-to-b ${level.color} p-5`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Racha actual</p>
          <div className="flex items-baseline gap-2 mt-1">
            <motion.span
              key={streak}
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`text-6xl font-black leading-none ${level.text}`}
            >
              {streak}
            </motion.span>
            <span className="text-lg text-gray-400 font-medium">
              {streak === 1 ? 'día' : 'días'}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">{level.msg}</p>
        </div>
        <motion.span
          animate={{ rotate: [0, -10, 10, -5, 0] }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl"
        >
          {level.emoji}
        </motion.span>
      </div>

      <div className="flex items-center gap-3">
        {best > 0 && best > streak && (
          <div className="flex items-center gap-1.5 bg-white/70 rounded-full px-3 py-1.5">
            <span className="text-xs text-gray-500">Récord:</span>
            <span className="text-xs font-bold text-indigo-600">{best} días</span>
          </div>
        )}
        {best > 0 && best === streak && streak > 0 && (
          <div className="flex items-center gap-1.5 bg-green-100 rounded-full px-3 py-1.5">
            <span className="text-xs font-bold text-green-700">🏆 ¡Nuevo récord!</span>
          </div>
        )}
        <div className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 ml-auto ${
          logged
            ? 'bg-green-100'
            : 'bg-orange-50'
        }`}>
          <span className={`text-xs font-bold ${logged ? 'text-green-700' : 'text-orange-500'}`}>
            {logged ? '✓ Registrado hoy' : '⏳ Pendiente hoy'}
          </span>
        </div>
      </div>
    </div>
  )
}
