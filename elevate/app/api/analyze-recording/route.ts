import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getAnthropicClient } from '@/lib/anthropic';
import type { AnalyzedMistake, AnalyzeRecordingResponse, MistakeType } from '@/types';

const MOCK_TRANSCRIPT = "Сотрудник: Добрый день! Хотите оформить кредитную карту? Клиент: У меня уже есть карта Humo. Сотрудник: Ну тогда ладно, понятно... Клиент: А депозиты у вас есть? Сотрудник: Да есть. Клиент: Хорошо, я подумаю. Сотрудник: Конечно, думайте.";

interface RawMistake {
  type: string;
  description: string;
  scriptFragment: string;
  momentTimestamp: number;
  severity: string;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid input', details: 'Malformed JSON' }, { status: 400 });
  }

  const parsed = body as Record<string, unknown>;

  if (!parsed.recordingId || typeof parsed.recordingId !== 'string') {
    return NextResponse.json({ error: 'Invalid input', details: 'recordingId is required' }, { status: 400 });
  }
  if (!parsed.userId || typeof parsed.userId !== 'string') {
    return NextResponse.json({ error: 'Invalid input', details: 'userId is required' }, { status: 400 });
  }

  const recordingId = parsed.recordingId;
  const userId = parsed.userId;

  const supabase = createClient();
  const { data, error: dbError } = await supabase
    .from('recordings')
    .select('id, transcript')
    .eq('id', recordingId)
    .single();

  if (dbError || data === null) {
    return NextResponse.json({ error: 'Recording not found' }, { status: 404 });
  }

  const transcript: string =
    data.transcript && typeof data.transcript === 'string' && data.transcript.length > 0
      ? data.transcript
      : MOCK_TRANSCRIPT;

  const userMessage =
    'Вот транскрипт разговора сотрудника с клиентом:\n' +
    transcript +
    '\n\nНайди ровно 3 ошибки.';

  const anthropic = getAnthropicClient();
  let aiResponse: Awaited<ReturnType<typeof anthropic.messages.create>>;
  try {
    aiResponse = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system:
        'Ты аналитик качества продаж в банке. Анализируй только паттерны речи сотрудника, игнорируй персональные данные клиента. Найди ровно 3 ошибки сотрудника которые стоили продажи. Отвечай строго в JSON без markdown обёртки: {"mistakes": [{"type": "objection_handling|closing|rapport|product_knowledge", "description": "что пошло не так", "scriptFragment": "точная цитата", "momentTimestamp": 0, "severity": "low|medium|high"}]}',
      messages: [{ role: 'user', content: userMessage }],
    });
  } catch (err) {
    const error = err as Error;
    return NextResponse.json({ error: 'Anthropic unavailable', details: error.message }, { status: 502 });
  }

  const rawText =
    aiResponse.content[0]?.type === 'text' ? aiResponse.content[0].text : null;

  if (rawText === null) {
    return NextResponse.json({ error: 'Anthropic unavailable', details: 'Empty response content' }, { status: 502 });
  }

  let parsedResponse: { mistakes?: RawMistake[] };
  try {
    parsedResponse = JSON.parse(rawText) as { mistakes?: RawMistake[] };
  } catch {
    return NextResponse.json({ error: 'Failed to parse Anthropic response', raw: rawText }, { status: 500 });
  }

  if (!Array.isArray(parsedResponse.mistakes) || parsedResponse.mistakes.length !== 3) {
    return NextResponse.json(
      { error: 'Expected exactly 3 mistakes', count: parsedResponse.mistakes?.length ?? 0 },
      { status: 500 }
    );
  }

  const rawMistakes = parsedResponse.mistakes as RawMistake[];
  const analyzedMistakes: AnalyzedMistake[] = [];

  for (const mistake of rawMistakes) {
    const { data: inserted, error: insertError } = await supabase
      .from('mistakes')
      .insert({
        user_id: userId,
        recording_id: recordingId,
        type: mistake.type,
        description: mistake.description,
        script_fragment: mistake.scriptFragment,
        moment_timestamp: mistake.momentTimestamp,
        severity: mistake.severity,
      })
      .select('id')
      .single();

    if (insertError) {
      return NextResponse.json(
        { error: 'Anthropic unavailable', details: 'DB write failed: ' + insertError.message },
        { status: 502 }
      );
    }

    analyzedMistakes.push({
      id: inserted.id as string,
      type: mistake.type as MistakeType,
      description: mistake.description,
      scriptFragment: mistake.scriptFragment,
      momentTimestamp: mistake.momentTimestamp,
    });
  }

  return NextResponse.json({ mistakes: analyzedMistakes } satisfies AnalyzeRecordingResponse, { status: 200 });
}
