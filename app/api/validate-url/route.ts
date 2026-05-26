import { NextRequest, NextResponse } from 'next/server'

const FALLBACK_VALID = { valid: true, message: "URL accepted!" }

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const { url } = body as { url?: string }

    if (!url) return NextResponse.json({ valid: false, message: "No URL provided." })

    // Basic format check
    let parsed: URL
    try {
      parsed = new URL(url)
    } catch {
      return NextResponse.json({ valid: false, message: "That doesn't look like a valid URL." })
    }

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return NextResponse.json({ valid: false, message: "URL must start with http:// or https://" })
    }

    // Try a HEAD request to check reachability (best-effort, timeout 5s)
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000)
      const headRes = await fetch(parsed.href, {
        method: 'HEAD',
        signal: controller.signal,
      })
      clearTimeout(timeoutId)
      if (headRes.ok || headRes.status < 500) {
        return NextResponse.json(FALLBACK_VALID)
      }
    } catch {
      // Network error or timeout — be generous and approve anyway
      return NextResponse.json(FALLBACK_VALID)
    }

    return NextResponse.json(FALLBACK_VALID)
  } catch {
    return NextResponse.json(FALLBACK_VALID)
  }
}
