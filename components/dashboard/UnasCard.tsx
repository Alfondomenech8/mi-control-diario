'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Hand } from 'lucide-react'
import { useNailStore } from '@/store/nailStore'
import { todayStr } from '@/lib/utils'

// Last 7 days date strings
function getLast7(): string[] {
  const today = todayStr()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today + 'T00:00:00')
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().split('T')[0]
  })
}

const INTENSITY_CONFIG = {
  'no':       { label: 'Limpio hoy 💚', bg: 'bg-emerald-100 text-emerald-700' },
  'un-poco':  { label: 'Un poco hoy 💛', bg: 'bg-yellow-100 text-yellow-700' },
  'bastante': { label: 'Bastante hoy ❤️', bg: 'bg-red-100 text-red-700' },
} as const

export default function UnasCard() {
  const { getStreak, getBestStreak, getToday, getEntry } = useNailStore()
  const streak = getStreak()
  const best = getBestStreak()
  const today = getToday()
  const logged = today.intensity !== null

  const last7 = getLast7()
  const cleanDays = last7.filter(d => getEntry(d)?.intensity === 'no').length

  const intensityConf = today.intensity !== null ? INTENSITY_CONFIG[today.intensity] : null

  return (
    <Link href="/unas">
      <motion.div
        whileTap={{ scale: 0.98 }}
        className={`rounded-3xl border p-5 space-y-3 shadow-sm transition-colors duration-300 ${
          today.intensity === 'no'
            ? 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200'
            : today.intensity !== null
            ? 'bg-white border-yellow-200'
            : 'bg-white border-emerald-100'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${today.intensity === 'no' ? 'bg-emerald-100' : 'bg-emerald-50'}`}>
              <Hand size={18} className="text-emerald-600" />
            </div>
            <p className="text-sm font-bold text-gray-800">Uñas</p>
          </div>
          {!logged && (
            <span className="text-xs font-semibold bg-orange-50 text-orange-500 px-2.5 py-1 rounded-full">
              Pendiente
            </span>
          )}
        </div>

        {/* Streak */}
        <div>
          <div className="flex items-baseline gap-1">
            <span className={`text-4xl font-black ${streak > 0 ? 'text-emerald-600' : 'text-gray-300'}`}>
              {streak}
            </span>
            <span className="text-lg text-gray-400 font-medium">
              {streak === 1 ? 'día' : 'días'} limpio{streak !== 1 ? 's' : ''}
            </span>
          </div>
          {best > streak && best > 0 && (
            <p className="text-xs text-gray-400 mt-0.5">Récord: {best} días</p>
          )}
        </div>

        {/* 7-day dots */}
        <div className="flex gap-1.5">
          {last7.map(date => {
            const e = getEntry(date)
            return (
              <div
                key={date}
                className={`flex-1 h-2 rounded-full transition-all ${
                  e?.intensity === 'no'       ? 'bg-emerald-500' :
                  e?.intensity === 'un-poco'  ? 'bg-yellow-400' :
                  e?.intensity === 'bastante' ? 'bg-red-500' :
                  date === todayStr()         ? 'bg-gray-200 ring-1 ring-indigo-300' :
                  'bg-gray-100'
                }`}
              />
            )
          })}
        </div>

        <div className={`w-full py-2.5 rounded-2xl text-center text-sm font-bold ${
          intensityConf ? intensityConf.bg : 'bg-emerald-600 text-white'
        }`}>
          {intensityConf ? intensityConf.label : '¿Cómo vas hoy?'}
        </div>
      </motion.div>
    </Link>
  )
}
