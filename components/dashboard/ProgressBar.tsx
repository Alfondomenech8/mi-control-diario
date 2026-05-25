'use client'
import { motion } from 'framer-motion'

interface Props {
  value: number      // 0 to 1
  color?: string     // tailwind bg class
  height?: string    // tailwind h class
}

export default function ProgressBar({ value, color = 'bg-indigo-500', height = 'h-2' }: Props) {
  const pct = Math.min(Math.max(value, 0), 1) * 100
  return (
    <div className={`w-full bg-gray-100 rounded-full overflow-hidden ${height}`}>
      <motion.div
        className={`${height} ${color} rounded-full`}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.1 }}
      />
    </div>
  )
}
