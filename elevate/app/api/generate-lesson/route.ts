import { NextRequest, NextResponse } from 'next/server'
import type { GenerateLessonResponse } from '@/types/index'
import { mockMistakes } from '@/lib/mock-data'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { mistakeId, userId, language } = body as {
      mistakeId: string
      userId: string
      language: 'ru' | 'uz'
    }

    if (!mistakeId || !userId || !language) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const mistake = mockMistakes.find((m) => m.id === mistakeId)

    if (!mistake) {
      return NextResponse.json({ error: 'Mistake not found' }, { status: 404 })
    }

    const response: GenerateLessonResponse = {
      lessonId: `lesson-${mistake.id}`,
      worldBestPractice: mistake.worldPractice,
      bankTopPractice: mistake.topPractice,
      personalNote: mistake.whatWentWrong,
    }

    return NextResponse.json(response)
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
