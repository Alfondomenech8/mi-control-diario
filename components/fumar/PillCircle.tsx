'use client'
import { motion } from 'framer-motion'

interface Props {
  index: number
  taken: boolean
  onToggle: () => void
}

export default function PillCircle({ index, taken, onToggle }: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.82 }}
      onClick={onToggle}
      className="focus:outline-none"
      style={{ width: 60, height: 60 }}
    >
      <motion.div
        animate={taken
          ? { backgroundColor: '#6366f1', borderColor: '#6366f1' }
          : { backgroundColor: '#ffffff', borderColor: '#e5e7eb' }
        }
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
        className="relative w-full h-full rounded-full border-2 flex items-center justify-center"
      >
        <motion.span
          animate={{ scale: taken ? 1 : 0, opacity: taken ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="absolute text-xl"
        >
          💊
        </motion.span>
        <motion.span
          animate={{ opacity: taken ? 0 : 1, scale: taken ? 0.5 : 1 }}
          className="text-base font-bold text-gray-400"
        >
          {index + 1}
        </motion.span>
      </motion.div>
    </motion.button>
  )
}
