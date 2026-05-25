'use client'
import { motion } from 'framer-motion'
import { NailIntensity } from '@/types'
import { useNailStore } from '@/store/nailStore'
import { todayStr } from '@/lib/utils'

const OPTIONS: {
  value: NonNullable<NailIntensity>
  label: string
  sub: string
  emoji: string
  selected: string
  idle: string
  border: string
}[] = [
  {
    value: 'no',
    label: 'NO',
    sub: 'Sin morderme',
    emoji: '💚',
    selected: 'bg-green-500 border-green-500',
    idle: 'bg-green-50 border-green-200',
    border: 'border-green-300',
  },
  {
    value: 'un-poco',
    label: 'UN POCO',
    sub: 'Algo hoy',
    emoji: '💛',
    selected: 'bg-yellow-400 border-yellow-400',
    idle: 'bg-yellow-50 border-yellow-200',
    border: 'border-yellow-300',
  },
  {
    value: 'bastante',
    label: 'BASTANTE',
    sub: 'Bastante hoy',
    emoji: '❤️',
    selected: 'bg-red-500 border-red-500',
    idle: 'bg-red-50 border-red-200',
    border: 'border-red-300',
  },
]

export default function IntensityButtons() {
  const { getToday, setIntensity } = useNailStore()
  const today = todayStr()
  const entry = getToday()
  const selected = entry.intensity

  return (
    <div className="space-y-3">
      {OPTIONS.map(opt => {
        const isSelected = selected === opt.value
        const isDimmed = selected !== null && !isSelected

        return (
          <motion.button
            key={opt.value}
            whileTap={{ scale: 0.96 }}
            animate={{ opacity: isDimmed ? 0.4 : 1 }}
            transition={{ duration: 0.15 }}
            onClick={() => setIntensity(today, isSelected ? null : opt.value)}
            className={`w-full py-6 rounded-3xl border-4 flex items-center justify-between px-6 transition-all duration-200 ${
              isSelected ? opt.selected + ' text-white' : opt.idle + ' text-gray-700'
            }`}
          >
            <div className="text-left">
              <p className={`text-3xl font-black tracking-tight leading-none ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                {opt.label}
              </p>
              <p className={`text-sm mt-1 font-medium ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>
                {opt.sub}
              </p>
            </div>
            <motion.span
              animate={{ scale: isSelected ? 1.2 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="text-4xl"
            >
              {opt.emoji}
            </motion.span>
          </motion.button>
        )
      })}
    </div>
  )
}
