'use client'
import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, FileSpreadsheet, Loader2 } from 'lucide-react'
import { useWorkoutStore } from '@/store/workoutStore'
import { parseExcelFile } from '@/lib/excelParser'

export default function ExcelUpload() {
  const { plan, setPlan, clearPlan } = useWorkoutStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setError('Solo se aceptan archivos .xlsx o .xls')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const days = await parseExcelFile(file)
      setPlan({
        uploadedAt: new Date().toISOString(),
        fileName: file.name,
        days,
      })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al procesar el archivo')
    } finally {
      setLoading(false)
    }
  }

  if (plan) {
    const totalExercises = plan.days.reduce((sum, d) => sum + d.exercises.length, 0)
    return (
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3"
      >
        <div className="p-2 bg-green-100 rounded-xl flex-shrink-0">
          <FileSpreadsheet size={20} className="text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-green-800 truncate">{plan.fileName}</p>
          <p className="text-xs text-green-600 mt-0.5">
            {plan.days.length} días · {totalExercises} ejercicios
          </p>
        </div>
        <button
          onClick={() => { clearPlan(); setError(null) }}
          className="p-2 rounded-full hover:bg-green-100 active:scale-90 transition-transform flex-shrink-0"
        >
          <X size={16} className="text-green-700" />
        </button>
      </motion.div>
    )
  }

  return (
    <div className="space-y-3">
      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="w-full border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center gap-3 bg-gray-50 active:bg-gray-100 transition-colors"
      >
        {loading ? (
          <Loader2 size={32} className="text-indigo-500 animate-spin" />
        ) : (
          <div className="p-3 bg-indigo-50 rounded-2xl">
            <Upload size={28} className="text-indigo-500" />
          </div>
        )}
        <div className="text-center">
          <p className="font-semibold text-gray-800">
            {loading ? 'Procesando...' : 'Subir plan de entrenamiento'}
          </p>
          <p className="text-xs text-gray-400 mt-1">Archivo Excel (.xlsx)</p>
          <p className="text-xs text-gray-400">Columnas: Día, Bloque, Músculo, Ejercicio, Series, Repeticiones, Notas</p>
        </div>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-red-50 border border-red-200 rounded-xl p-3"
          >
            <p className="text-sm text-red-600">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
