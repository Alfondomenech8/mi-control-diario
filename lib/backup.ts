export interface BackupData {
  version: '1.0'
  exportedAt: string
  app: 'mi-control-diario'
  stores: {
    workout: unknown
    food: unknown
    smoking: unknown
    nails: unknown
  }
}

export function exportAllData(): BackupData {
  const workoutRaw = localStorage.getItem('mcd-workout-store')
  const foodRaw = localStorage.getItem('mcd-food-store')
  const smokingRaw = localStorage.getItem('mcd-smoking-store')
  const nailsRaw = localStorage.getItem('mcd-nail-store')

  return {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    app: 'mi-control-diario',
    stores: {
      workout: workoutRaw ? JSON.parse(workoutRaw) : null,
      food: foodRaw ? JSON.parse(foodRaw) : null,
      smoking: smokingRaw ? JSON.parse(smokingRaw) : null,
      nails: nailsRaw ? JSON.parse(nailsRaw) : null,
    },
  }
}

export function downloadBackup(): void {
  const data = exportAllData()
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `mi-control-diario-backup-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function restoreBackup(json: string): { ok: boolean; error?: string } {
  try {
    const data: BackupData = JSON.parse(json)
    if (data.app !== 'mi-control-diario') {
      return { ok: false, error: 'Archivo no válido para esta app' }
    }
    if (data.stores.workout) localStorage.setItem('mcd-workout-store', JSON.stringify(data.stores.workout))
    if (data.stores.food) localStorage.setItem('mcd-food-store', JSON.stringify(data.stores.food))
    if (data.stores.smoking) localStorage.setItem('mcd-smoking-store', JSON.stringify(data.stores.smoking))
    if (data.stores.nails) localStorage.setItem('mcd-nail-store', JSON.stringify(data.stores.nails))
    return { ok: true }
  } catch {
    return { ok: false, error: 'El archivo está dañado o no es válido' }
  }
}

export function clearAllData(): void {
  localStorage.removeItem('mcd-workout-store')
  localStorage.removeItem('mcd-food-store')
  localStorage.removeItem('mcd-smoking-store')
  localStorage.removeItem('mcd-nail-store')
}
