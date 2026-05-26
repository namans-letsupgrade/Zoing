import { createClient, SupabaseClient } from '@supabase/supabase-js'

let _client: SupabaseClient | null = null

/**
 * Returns a Supabase client only when called at runtime with valid env vars.
 * Never instantiated at module load / build time — avoids prerender errors.
 */
export function getSupabase(): SupabaseClient | null {
  if (typeof window === 'undefined') return null // SSR / prerender — skip

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

  // Guard against placeholder values written to .env.local
  if (!url || !key || url.startsWith('your_') || key.startsWith('your_')) return null

  if (!_client) {
    try {
      _client = createClient(url, key)
    } catch {
      return null
    }
  }
  return _client
}
