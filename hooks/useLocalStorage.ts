'use client'
import { useState, useEffect, useCallback } from 'react'
import { loadState, saveState } from '@/lib/storage'
import { AppState } from '@/types'

export function useStore() {
  const [state, setState] = useState<AppState | null>(null)

  useEffect(() => {
    setState(loadState())
  }, [])

  const update = useCallback((updater: (prev: AppState) => AppState) => {
    setState(prev => {
      if (!prev) return prev
      const next = updater(prev)
      saveState(next)
      return next
    })
  }, [])

  return { state, update }
}
