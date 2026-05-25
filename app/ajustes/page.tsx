'use client'
import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AppShell from '@/components/layout/AppShell'
import { downloadBackup, restoreBackup, clearAllData } from '@/lib/backup'
import { Download, Upload, Trash2, ChevronRight, Database, Shield, Smartphone } from 'lucide-react'

function ConfirmDialog({ message, onConfirm, onCancel }: { message: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm px-4 pb-8"
      onClick={onCancel}
    >
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-4"
      >
        <p className="text-base font-bold text-gray-900 text-center">{message}</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-3 rounded-2xl bg-gray-100 text-gray-700 font-semibold">Cancelar</button>
          <button onClick={onConfirm} className="flex-1 py-3 rounded-2xl bg-red-500 text-white font-semibold">Confirmar</button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function AjustesPage() {
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null)
  const [confirm, setConfirm] = useState<(() => void) | null>(null)
  const [confirmMsg, setConfirmMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  function showToast(msg: string, ok: boolean) {
    setToast({ msg, ok })
    setTimeout(() => setToast(null), 3000)
  }

  function askConfirm(msg: string, fn: () => void) {
    setConfirmMsg(msg)
    setConfirm(() => fn)
  }

  function handleExport() {
    try {
      downloadBackup()
      showToast('✓ Backup descargado', true)
    } catch {
      showToast('Error al exportar', false)
    }
  }

  function handleImport(file: File) {
    const reader = new FileReader()
    reader.onload = e => {
      const result = restoreBackup(e.target!.result as string)
      if (result.ok) {
        showToast('✓ Datos restaurados — recarga la app', true)
      } else {
        showToast(result.error ?? 'Error al importar', false)
      }
    }
    reader.readAsText(file)
  }

  function handleClear() {
    clearAllData()
    showToast('✓ Datos eliminados — recarga la app', true)
  }

  // Data size estimate
  const keys = ['mcd-workout-store', 'mcd-food-store', 'mcd-smoking-store', 'mcd-nail-store']
  const dataSize = typeof window !== 'undefined'
    ? keys.reduce((sum, k) => sum + (localStorage.getItem(k)?.length ?? 0), 0)
    : 0
  const dataSizeKB = (dataSize / 1024).toFixed(1)

  return (
    <AppShell title="Ajustes">
      {/* Backup section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1.5">
            <Database size={12} /> Datos y backup
          </p>
        </div>
        <div className="divide-y divide-gray-50">
          {/* Storage info */}
          <div className="flex items-center gap-3 px-4 py-3.5">
            <Database size={18} className="text-gray-400 flex-shrink-0" />
            <span className="text-sm text-gray-700 flex-1">Datos almacenados</span>
            <span className="text-sm font-bold text-gray-500">{dataSizeKB} KB</span>
          </div>
          {/* Export */}
          <button
            onClick={handleExport}
            className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-gray-50 transition-colors"
          >
            <Download size={18} className="text-indigo-500 flex-shrink-0" />
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-gray-800">Exportar backup</p>
              <p className="text-xs text-gray-400">Descarga todos tus datos en JSON</p>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
          {/* Import */}
          <button
            onClick={() => fileRef.current?.click()}
            className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-gray-50 transition-colors"
          >
            <Upload size={18} className="text-green-500 flex-shrink-0" />
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-gray-800">Restaurar backup</p>
              <p className="text-xs text-gray-400">Importa un archivo JSON de backup</p>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
          <input ref={fileRef} type="file" accept=".json" className="hidden"
            onChange={e => e.target.files?.[0] && handleImport(e.target.files[0])} />
          {/* Clear data */}
          <button
            onClick={() => askConfirm('¿Eliminar TODOS los datos? Esta acción no se puede deshacer.', handleClear)}
            className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-red-50 transition-colors"
          >
            <Trash2 size={18} className="text-red-500 flex-shrink-0" />
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-red-600">Borrar todos los datos</p>
              <p className="text-xs text-gray-400">Elimina todo el historial y configuración</p>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
        </div>
      </div>

      {/* PWA install hint */}
      <div className="bg-indigo-50 rounded-2xl border border-indigo-100 p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Smartphone size={16} className="text-indigo-500" />
          <p className="text-sm font-bold text-indigo-800">Instalar en iPhone</p>
        </div>
        <p className="text-xs text-indigo-600 leading-relaxed">
          Toca el botón <strong>Compartir</strong> en Safari y selecciona <strong>&quot;Añadir a pantalla de inicio&quot;</strong> para usar la app como si fuera nativa.
        </p>
      </div>

      {/* App info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1.5">
            <Shield size={12} /> Privacidad
          </p>
        </div>
        <div className="px-4 py-4 space-y-2">
          <p className="text-xs text-gray-500 leading-relaxed">
            Todos tus datos se guardan <strong>únicamente en tu dispositivo</strong>. No hay servidores, no hay cuentas, no hay sincronización en la nube.
          </p>
          <p className="text-xs text-gray-400">
            Versión 1.0.0 · Mi Control Diario
          </p>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className={`fixed bottom-24 left-4 right-4 max-w-sm mx-auto z-50 py-3.5 px-4 rounded-2xl text-sm font-semibold text-white text-center shadow-lg ${
              toast.ok ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm dialog */}
      <AnimatePresence>
        {confirm && (
          <ConfirmDialog
            message={confirmMsg}
            onConfirm={() => { confirm(); setConfirm(null) }}
            onCancel={() => setConfirm(null)}
          />
        )}
      </AnimatePresence>
    </AppShell>
  )
}
