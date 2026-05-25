'use client'
import { motion } from 'framer-motion'
import { MealQuality } from '@/types'

const OPTIONS: { value: NonNullable<MealQuality>; label: string; emoji: string; active: string; bg: string }[] = [
  { value: 'bien',    label: 'Bien',    emoji: '😊', active: 'bg-green-500 text-white',  bg: 'bg-green-50 text-green-700' },
  { value: 'regular', label: 'Regular', emoji: '😐', active: 'bg-yellow-400 text-white', bg: 'bg-yellow-50 text-yellow-700' },
  { value: 'mal',     label: 'Mal',     emoji: '😞', active: 'bg-red-500 text-white',    bg: 'bg-red-50 text-red-600' },
]

interface Props {
  value: MealQuality
  onChange: (q: MealQuality) => void
}

export default function QualityPicker({ value, onChange }: Props) {
  return (
    <div className="flex gap-2">
      {OPTIONS.map(opt => (
        <motion.button
          key={opt.value}
          whileTap={{ scale: 0.92 }}
          onClick={() => onChange(value === opt.value ? null : opt.value)}
          className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 rounded-xl font-semibold text-xs transition-all duration-150 ${
            value === opt.value ? opt.active : opt.bg
          }`}
        >
          <span className="text-lg">{opt.emoji}</span>
          <span>{opt.label}</span>
        </motion.button>
      ))}
    </div>
  )
}
