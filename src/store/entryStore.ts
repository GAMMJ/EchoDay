import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DayEntry } from '@/types'

interface EntryStore {
  entries: Record<string, DayEntry>  // key: "YYYY-MM-DD"
  saveEntry: (entry: DayEntry) => void
  deleteEntry: (date: string) => void
  getEntry: (date: string) => DayEntry | undefined
}

export const useEntryStore = create<EntryStore>()(
  persist(
    (set, get) => ({
      entries: {},

      saveEntry: (entry) =>
        set((s) => ({
          entries: { ...s.entries, [entry.date]: entry }
        })),

      deleteEntry: (date) =>
        set((s) => {
          const next = { ...s.entries }
          delete next[date]
          return { entries: next }
        }),

      getEntry: (date) => get().entries[date],
    }),
    { name: 'echoday-entries' }
  )
)
