import { getSupabase } from './supabase'

const SESSION_KEY = 'zoing-session-id'

function getSessionId(): string {
  if (typeof window === 'undefined') return 'ssr'
  let id = localStorage.getItem(SESSION_KEY)
  if (!id) {
    id = `session-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    localStorage.setItem(SESSION_KEY, id)
  }
  return id
}

interface SaveableState {
  playerName: string
  currentRP: number
  currentLevel: number
  completedChallenges: string[]
}

export async function saveSession(state: SaveableState): Promise<void> {
  const supabase = getSupabase() // lazy — returns null at build/SSR time
  if (!supabase) return

  try {
    await supabase.from('game_sessions').upsert(
      {
        session_id: getSessionId(),
        player_name: state.playerName,
        current_rp: state.currentRP,
        current_level: state.currentLevel,
        completed_challenges: state.completedChallenges,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'session_id' }
    )
  } catch {
    // Never block the game for a save failure
  }
}
