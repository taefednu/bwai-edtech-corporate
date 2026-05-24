import { NextRequest, NextResponse } from 'next/server'
import type { GenerateSummaryResponse } from '@/types/index'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { sessionId, userId, language } = body as {
      sessionId: string
      userId: string
      language: 'ru' | 'uz'
    }

    if (!sessionId || !userId || !language) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const response: GenerateSummaryResponse = {
      skillScores: {
        objectionHandling: 78,
        rapport: 65,
        closing: 81,
      },
      summary: "Хорошая работа с возражением по карте Humo. Техника 'Да, и...' сработала.",
      dailyTip: 'Перед предложением продукта задай один открытый вопрос о потребности клиента.',
      improvement: 'Работа с возражениями выросла на 12% по сравнению со вчера.',
    }

    return NextResponse.json(response)
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
