export interface WorkoutSession {
  id: string
  date: string
  name: string
  exercises: Exercise[]
  completed: boolean
  duration?: number
}

export interface Exercise {
  id: string
  name: string
  sets: WorkoutSet[]
}

export interface WorkoutSet {
  id: string
  reps: number
  weight: number
  completed: boolean
}

export interface FoodDay {
  date: string
  meals: Meal[]
  waterGlasses: number
  targetCalories: number
}

export interface Meal {
  id: string
  type: 'desayuno' | 'almuerzo' | 'cena' | 'snack'
  description: string
  calories: number
  completed: boolean
}

export interface SmokingData {
  quitDate: string
  dailyLog: SmokingLog[]
  dailyTarget: number
}

export interface SmokingLog {
  date: string
  cigarettes: number
  urges: number
}

export interface NailData {
  startDate: string
  dailyLog: NailLog[]
}

export interface NailLog {
  date: string
  episodes: number
  clean: boolean
}

export interface AppState {
  workouts: WorkoutSession[]
  foodDays: FoodDay[]
  smoking: SmokingData
  nails: NailData
  darkMode: boolean
  lastUpdated: string
}

// ─── Entrenamiento ───────────────────────────────────────────────────────────

export interface ExcelRow {
  dia: string
  bloque: string
  musculo: string
  ejercicio: string
  series: string | number
  repsTiempo: string
  notas: string
}

export interface SetState {
  index: number
  completed: boolean
}

export interface WorkoutExercise {
  id: string
  bloque: string
  musculo: string
  ejercicio: string
  seriesTotal: number
  repsTiempo: string
  notasPlan: string
  // session state
  started: boolean
  completed: boolean
  sets: SetState[]
  pesoUsado: string
  notasPersonales: string
}

export interface WorkoutDay {
  dia: string
  exercises: WorkoutExercise[]
}

export interface WorkoutSessionHistory {
  id: string
  date: string           // YYYY-MM-DD
  dayName: string        // "Día A", "Día B", etc.
  exercises: WorkoutExercise[]
  completedAt?: string
  totalSets: number
  completedSets: number
}

export interface WorkoutPlan {
  uploadedAt: string
  fileName: string
  days: WorkoutDay[]
}

// ─── Comida ──────────────────────────────────────────────────────────────────

export type MealQuality = 'bien' | 'regular' | 'mal' | null

export interface MealEntry {
  description: string
  quality: MealQuality
}

export type MealKey = 'desayuno' | 'comida' | 'merienda' | 'cena' | 'snacks'

export interface FoodDayEntry {
  date: string              // YYYY-MM-DD
  desayuno: MealEntry
  comida: MealEntry
  merienda: MealEntry
  cena: MealEntry
  snacks: MealEntry
  aguaLitros: number        // increments of 0.25
  peso: string              // "72.5"
  alcohol: boolean
  cantidadAlcohol: string   // "1 cerveza", free text
  notas: string
}

// ─── Fumar ───────────────────────────────────────────────────────────────────

export type AnxietyLevel = 'baja' | 'media' | 'alta' | null

export interface SmokingDayEntry {
  date: string              // YYYY-MM-DD
  treatmentDay: number      // 4..25
  pillsTaken: boolean[]     // array length = pillsForDay, each = taken or not
  fumado: boolean
  cigarrillos: number       // 0 if not smoked
  ansiedad: AnxietyLevel
  notas: string
}

// ─── Uñas ────────────────────────────────────────────────────────────────────

export type NailIntensity = 'no' | 'un-poco' | 'bastante' | null

export type NailMoment = 'mañana' | 'tarde' | 'noche' | 'todo-el-día'

export type NailReason = 'estrés' | 'aburrimiento' | 'ansiedad' | 'costumbre' | 'otro'

export interface NailDayEntry {
  date: string                   // YYYY-MM-DD
  intensity: NailIntensity       // null = not logged yet
  moments: NailMoment[]          // can select multiple
  reasons: NailReason[]          // can select multiple
  notas: string
}
