'use client'
import { useFoodStore } from '@/store/foodStore'
import { MealKey } from '@/types'
import { motion } from 'framer-motion'

const MEALS: { key: MealKey; emoji: string }[] = [
  { key: 'desayuno', emoji: '🌅' },
  { key: 'comida',   emoji: '🍽️' },
  { key: 'merienda', emoji: '🍎' },
  { key: 'cena',     emoji: '🌙' },
  { key: 'snacks',   emoji: '🍫' },
]

const QUALITY_COLOR: Record<string, string> = {
  bien:    'bg-green-500',
  regular: 'bg-yellow-400',
  mal:     'bg-red-500',
}

export default function DayProgress() {
  const { getToday } = useFoodStore()
  const today = getToday()

  const statuses = MEALS.map(m => {
    const entry = today[m.key]
    const done = !!(entry.description || entry.quality)
    return { ...m, done, quality: entry.quality }
  })

  const completed = statuses.filter(s => s.done).length
  const bien = statuses.filter(s => s.quality === 'bien').length
  const regular = statuses.filter(s => s.quality === 'regular').length
  const mal = statuses.filter(s => s.quality === 'mal').length
  const percent = Math.round((completed / 5) * 100)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-700">
          {completed}/5 comidas registradas
        </p>
        <span className="text-sm font-bold text-indigo-600">{percent}%</span>
      </div>

      {/* Meal circles */}
      <div className="flex gap-2">
        {statuses.map(s => (
          <div key={s.key} className="flex-1 flex flex-col items-center gap-1">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm transition-all ${
              s.done
                ? s.quality ? QUALITY_COLOR[s.quality] + ' text-white' : 'bg-indigo-100'
                : 'bg-gray-100'
            }`}>
              {s.emoji}
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-indigo-500 rounded-full"
          animate={{ width: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        />
      </div>

      {/* Quality summary */}
      {(bien + regular + mal) > 0 && (
        <div className="flex gap-2">
          {bien > 0 && (
            <span className="text-xs font-semibold bg-green-100 text-green-700 px-2.5 py-1 rounded-full">
              {bien} bien
            </span>
          )}
          {regular > 0 && (
            <span className="text-xs font-semibold bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-full">
              {regular} regular
            </span>
          )}
          {mal > 0 && (
            <span className="text-xs font-semibold bg-red-100 text-red-600 px-2.5 py-1 rounded-full">
              {mal} mal
            </span>
          )}
        </div>
      )}
    </div>
  )
}
