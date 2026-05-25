import * as XLSX from 'xlsx'
import { ExcelRow, WorkoutDay, WorkoutExercise } from '@/types'

function parseSeriesCount(val: string | number | undefined): number {
  if (!val) return 3
  const str = String(val).trim().toLowerCase()
  // "4 vueltas", "4 series", "4x", etc.
  const match = str.match(/^(\d+)/)
  return match ? parseInt(match[1], 10) : 3
}

function normalizeHeader(h: string): string {
  return h
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '')
}

export async function parseExcelFile(file: File): Promise<WorkoutDay[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target!.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: 'array' })
        const sheetName = workbook.SheetNames[0]
        const sheet = workbook.Sheets[sheetName]
        const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' })

        if (rawRows.length === 0) {
          reject(new Error('El archivo Excel está vacío'))
          return
        }

        // Map headers flexibly
        const headerMap: Record<string, string> = {}
        const firstRow = rawRows[0]
        for (const key of Object.keys(firstRow)) {
          const norm = normalizeHeader(key)
          if (norm.includes('dia') || norm.includes('day')) headerMap.dia = key
          else if (norm.includes('bloque') || norm.includes('block')) headerMap.bloque = key
          else if (norm.includes('musculo') || norm.includes('muscle')) headerMap.musculo = key
          else if (norm.includes('ejercicio') || norm.includes('exercise')) headerMap.ejercicio = key
          else if (norm.includes('serie')) headerMap.series = key
          else if (norm.includes('rep') || norm.includes('tiempo') || norm.includes('time')) headerMap.repsTiempo = key
          else if (norm.includes('nota') || norm.includes('note')) headerMap.notas = key
        }

        const rows: ExcelRow[] = rawRows.map(row => ({
          dia: String(row[headerMap.dia] ?? '').trim(),
          bloque: String(row[headerMap.bloque] ?? '').trim(),
          musculo: String(row[headerMap.musculo] ?? '').trim(),
          ejercicio: String(row[headerMap.ejercicio] ?? '').trim(),
          series: (row[headerMap.series] as string | number | undefined) ?? 3,
          repsTiempo: String(row[headerMap.repsTiempo] ?? '').trim(),
          notas: String(row[headerMap.notas] ?? '').trim(),
        })).filter(r => r.ejercicio)

        // Group by día
        const dayMap = new Map<string, WorkoutExercise[]>()
        for (const row of rows) {
          const dia = row.dia || 'Día 1'
          if (!dayMap.has(dia)) dayMap.set(dia, [])
          const seriesTotal = parseSeriesCount(row.series)
          const exercise: WorkoutExercise = {
            id: `${dia}-${row.ejercicio}-${Math.random().toString(36).slice(2, 7)}`,
            bloque: row.bloque,
            musculo: row.musculo,
            ejercicio: row.ejercicio,
            seriesTotal,
            repsTiempo: row.repsTiempo,
            notasPlan: row.notas,
            started: false,
            completed: false,
            sets: Array.from({ length: seriesTotal }, (_, i) => ({ index: i, completed: false })),
            pesoUsado: '',
            notasPersonales: '',
          }
          dayMap.get(dia)!.push(exercise)
        }

        const days: WorkoutDay[] = Array.from(dayMap.entries()).map(([dia, exercises]) => ({
          dia,
          exercises,
        }))

        resolve(days)
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = () => reject(new Error('Error al leer el archivo'))
    reader.readAsArrayBuffer(file)
  })
}
