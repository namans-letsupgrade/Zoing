import { NextRequest, NextResponse } from 'next/server'

const FALLBACK = {
  approved: true,
  feedback: "Looks good! Keep building.",
  rpAward: 50,
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const { imageBase64, mediaType, task, challengeId } = body

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey || !imageBase64) {
      return NextResponse.json(FALLBACK)
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-5',
        max_tokens: 500,
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType ?? 'image/jpeg',
                data: imageBase64,
              },
            },
            {
              type: 'text',
              text: `You are a Zomato engineering manager AI reviewing intern work.\nTask the intern was asked to complete: ${task ?? 'Complete the challenge'}\nChallenge ID: ${challengeId ?? 'unknown'}\n\nLook at this screenshot. Did they complete the task?\nBe generous — give credit for reasonable attempts and partial completion.\nReply ONLY with JSON, no markdown: {"approved": boolean, "feedback": "one warm encouraging sentence", "rpAward": number (50 if approved, 0 if not)}`,
            },
          ],
        }],
      }),
    })

    if (!response.ok) return NextResponse.json(FALLBACK)

    const data = await response.json()
    const text: string = data?.content?.[0]?.text ?? ''

    // Strip markdown fences if present
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const parsed = JSON.parse(cleaned)
    return NextResponse.json(parsed)
  } catch {
    // Never block the user — default to approval
    return NextResponse.json(FALLBACK)
  }
}
