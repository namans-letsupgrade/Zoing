import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { saveSession } from './supabase-sync'

interface RPEvent { action: string; delta: number; from: number; to: number; timestamp: number }

interface GameStore {
  playerName: string
  currentRP: number
  currentLevel: number
  currentChallenge: string
  weaponChoice: 'cursor' | 'bolt' | null
  featureChoice: 'chatbot' | 'tracker' | null
  toingDownloads: number
  zoingSignups: number
  missionAccepted: boolean
  completedChallenges: string[]
  rpHistory: RPEvent[]
  setPlayerName: (name: string) => void
  addRP: (amount: number, action: string) => void
  deductRP: (amount: number, action: string) => void
  completeChallenge: (id: string) => void
  setWeapon: (weapon: 'cursor' | 'bolt') => void
  setFeature: (feature: 'chatbot' | 'tracker') => void
  incrementSignups: (amount: number) => void
  tickToing: () => void
  setLevel: (level: number) => void
  reset: () => void
}

export const useGame = create<GameStore>()(
  persist(
    (set) => ({
      playerName: '',
      currentRP: 500,
      currentLevel: 1,
      currentChallenge: '1.1',
      weaponChoice: null,
      featureChoice: null,
      toingDownloads: 10000,
      zoingSignups: 0,
      missionAccepted: false,
      completedChallenges: [],
      rpHistory: [],

      setPlayerName: (name) => set({ playerName: name }),

      addRP: (amount, action) => set((state) => {
        const from = state.currentRP
        const to = Math.min(1000, from + amount)
        const next = {
          currentRP: to,
          rpHistory: [...state.rpHistory, { action, delta: amount, from, to, timestamp: Date.now() }]
        }
        void saveSession({ ...state, ...next })
        return next
      }),

      deductRP: (amount, action) => set((state) => {
        const from = state.currentRP
        const to = Math.max(0, from - amount)
        const next = {
          currentRP: to,
          rpHistory: [...state.rpHistory, { action, delta: -amount, from, to, timestamp: Date.now() }]
        }
        void saveSession({ ...state, ...next })
        return next
      }),

      completeChallenge: (id) => set((state) => {
        const next = { completedChallenges: [...state.completedChallenges, id] }
        void saveSession({ ...state, ...next })
        return next
      }),

      setWeapon: (weapon) => set({ weaponChoice: weapon }),
      setFeature: (feature) => set({ featureChoice: feature }),
      incrementSignups: (amount) => set((state) => ({ zoingSignups: state.zoingSignups + amount })),
      tickToing: () => set((state) => ({ toingDownloads: state.toingDownloads + Math.floor(Math.random() * 1500 + 500) })),
      setLevel: (level) => set({ currentLevel: level }),
      reset: () => set({ currentRP: 500, currentLevel: 1, currentChallenge: '1.1', completedChallenges: [], rpHistory: [], weaponChoice: null, featureChoice: null }),
    }),
    { name: 'zoing-game' }
  )
)
