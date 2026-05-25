'use client'
import { motion } from 'framer-motion'
import { Pill, Calendar } from 'lucide-react'
import { useSmokingStore, TREATMENT, START_TREATMENT_DAY, TREATMENT_TOTAL_DAYS } from '@/store/smokingStore'
import { todayStr } from '@/lib/utils'

export default function TreatmentSetup() {
  const { setStartDate } = useSmokingStore()
  const pillsDay4 = TREATMENT[START_TREATMENT_DAY]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Hero card */}
      <div className="bg-gradient-to-b from-indigo-50 to-white rounded-2xl border border-indigo-100 p-6 text-center space-y-3">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
          <Pill size={32} className="text-indigo-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Tratamiento para dejar de fumar</h2>
          <p className="text-sm text-gray-500 mt-1">Empiezas en el Día {START_TREATMENT_DAY} del protocolo</p>
        </div>
        <div className="bg-indigo-50 rounded-xl p-3">
          <p className="text-3xl font-bold text-indigo-700">{pillsDay4}</p>
          <p className="text-sm text-indigo-500">pastillas hoy (Día {START_TREATMENT_DAY})</p>
        </div>
      </div>

      {/* Schedule preview */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
          <Calendar size={14} className="text-gray-400" />
          Resumen del tratamiento
        </h3>
        <div className="space-y-2">
          {[
            { range: 'Días 4-12', pills: 5, days: 9 },
            { range: 'Días 13-16', pills: 4, days: 4 },
            { range: 'Días 17-20', pills: 3, days: 4 },
            { range: 'Días 21-25', pills: 1, days: 5 },
          ].map(row => (
            <div key={row.range} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-600">{row.range}</span>
              <div className="flex items-center gap-1">
                {Array.from({ length: row.pills }, (_, i) => (
                  <span key={i} className="w-3 h-3 rounded-full bg-indigo-400 inline-block" />
                ))}
                <span className="text-xs text-gray-400 ml-1">{row.pills}/día</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3 text-center">
          Duración total: {TREATMENT_TOTAL_DAYS - START_TREATMENT_DAY + 1} días (Día {START_TREATMENT_DAY} → Día {TREATMENT_TOTAL_DAYS})
        </p>
      </div>

      {/* Start button */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => setStartDate(todayStr())}
        className="w-full py-4 bg-indigo-600 text-white font-bold text-base rounded-2xl shadow-md active:scale-95 transition-transform"
      >
        Empezar hoy — Día {START_TREATMENT_DAY}
      </motion.button>
    </motion.div>
  )
}
