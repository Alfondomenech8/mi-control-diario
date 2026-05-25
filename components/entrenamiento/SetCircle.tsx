'use client'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface SetCircleProps {
  index: number
  completed: boolean
  onToggle: () => void
}

export default function SetCircle({ index, completed, onToggle }: SetCircleProps) {
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.85 }}
      className="relative flex items-center justify-center focus:outline-none"
      style={{ width: 48, height: 48 }}
    >
      <motion.div
        animate={completed
          ? { backgroundColor: '#6366f1', borderColor: '#6366f1', scale: 1 }
          : { backgroundColor: '#ffffff', borderColor: '#d1d5db', scale: 1 }
        }
        initial={false}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className="w-11 h-11 rounded-full border-2 flex items-center justify-center"
      >
        <motion.div
          animate={{ opacity: completed ? 1 : 0, scale: completed ? 1 : 0.5 }}
          transition={{ duration: 0.15 }}
          className="absolute"
        >
          <Check size={18} strokeWidth={3} color="white" />
        </motion.div>
        <motion.span
          animate={{ opacity: completed ? 0 : 1 }}
          className="text-sm font-bold text-gray-500"
        >
          {index + 1}
        </motion.span>
      </motion.div>
    </motion.button>
  )
}
