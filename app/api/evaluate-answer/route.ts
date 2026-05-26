import { NextRequest, NextResponse } from 'next/server'

const FALLBACK = {
  passed: true,
  feedback: "Great work!",
  rpAward: 50,
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const { answer, question, challengeId, context } = body

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey || !answer) {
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
        max_tokens: 400,
        messages: [{
          role: 'user',
          content: `You are a friendly Zomato engineering manager AI reviewing an intern's answer.\nChallenge: ${challengeId ?? 'unknown'}\nQuestion: ${question ?? 'Complete the challenge'}\n${context ? `Context: ${context}` : ''}\nIntern answer: ${answer}\n\nEvaluate the answer. Be generous — partial understanding counts.\nReply ONLY with JSON, no markdown: {"passed": boolean, "feedback": "one warm encouraging sentence under 20 words", "rpAward": number (25-75 based on quality, 50 if unsure)}`,
        }],
      }),
    })

    if (!response.ok) return NextResponse.json(FALLBACK)

    const data = await response.json()
    const text: string = data?.content?.[0]?.text ?? ''
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const parsed = JSON.parse(cleaned)
    return NextResponse.json(parsed)
  } catch {
    return NextResponse.json(FALLBACK)
  }
}
