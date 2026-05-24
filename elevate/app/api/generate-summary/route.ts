import { NextRequest, NextResponse } from 'next/server'
import type { GenerateSummaryResponse } from '@/types/index'
import { createClient } from '@/lib/supabase/server'
import { getAnthropicClient } from '@/lib/anthropic'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { sessionId, userId, language } = body as {
      sessionId: string
      userId: string
      language: 'ru' | 'uz'
    }

    if (!sessionId || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const supabase = createClient()

    const { data: session, error: sessionError } = await supabase
      .from('sessions')
      .select('id')
      .eq('id', sessionId)
      .eq('user_id', userId)
      .single()

    if (sessionError || !session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    const { data: messages, error: messagesError } = await supabase
      .from('practice_messages')
      .select('role, content')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true })

    if (messagesError) {
      return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
    }

    const transcript = (messages ?? [])
      .map((m: { role: string; content: string }) =>
        `${m.role === 'ai_client' ? 'Клиент' : 'Сотрудник'}: ${m.content}`
      )
      .join('\n')

    const systemPrompt = `Ты коуч по продажам. Оцениваешь практику сотрудника. Будь поддерживающим — показывай рост, не провал. Язык: ${language}. Отвечай строго в JSON без markdown: {"skillScores": {"objectionHandling": 0-100, "rapport": 0-100, "closing": 0-100}, "summary": "2-3 предложения", "dailyTip": "один конкретный совет на сегодняшний рабочий день", "improvement": "что улучшилось позитивно"}`

    let parsed: GenerateSummaryResponse

    try {
      const anthropic = getAnthropicClient()
      const aiResponse = await anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 512,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: `Вот диалог практики:\n\n${transcript}\n\nОцени работу сотрудника.`,
          },
        ],
      })

      const raw = aiResponse.content[0].type === 'text' ? aiResponse.content[0].text : ''
      parsed = JSON.parse(raw) as GenerateSummaryResponse
    } catch {
      return NextResponse.json({ error: 'AI service unavailable' }, { status: 502 })
    }

    await supabase
      .from('sessions')
      .update({
        skill_scores: parsed.skillScores,
        summary: parsed.summary,
        daily_tip: parsed.dailyTip,
        completed_at: new Date().toISOString(),
      })
      .eq('id', sessionId)

    return NextResponse.json(parsed)
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
