import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getAnthropicClient } from '@/lib/anthropic';
import type { PracticeChatResponse } from '@/types';

export async function POST(request: Request): Promise<NextResponse<PracticeChatResponse | { error: string; details?: string; raw?: string }>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid input', details: 'Malformed JSON' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ error: 'Invalid input', details: 'body is required or invalid' }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;

  if (typeof raw.sessionId !== 'string' || raw.sessionId.trim() === '') {
    return NextResponse.json({ error: 'Invalid input', details: 'sessionId is required or invalid' }, { status: 400 });
  }
  if (typeof raw.message !== 'string' || raw.message.trim() === '') {
    return NextResponse.json({ error: 'Invalid input', details: 'message is required or invalid' }, { status: 400 });
  }
  if (typeof raw.mistakeContext !== 'string' || raw.mistakeContext.trim() === '') {
    return NextResponse.json({ error: 'Invalid input', details: 'mistakeContext is required or invalid' }, { status: 400 });
  }
  if (raw.language !== 'ru' && raw.language !== 'uz') {
    return NextResponse.json({ error: 'Invalid input', details: 'language is required or invalid' }, { status: 400 });
  }
  if (!Array.isArray(raw.history)) {
    return NextResponse.json({ error: 'Invalid input', details: 'history is required or invalid' }, { status: 400 });
  }

  const sessionId = raw.sessionId as string;
  const message = raw.message as string;
  const mistakeContext = raw.mistakeContext as string;
  const language = raw.language as 'ru' | 'uz';
  const history = raw.history as { role: 'ai_client' | 'employee'; content: string }[];

  const supabase = createClient();
  const { data: sessionData, error: sessionError } = await supabase
    .from('sessions')
    .select('id')
    .eq('id', sessionId)
    .single();

  if (sessionError || sessionData === null) {
    return NextResponse.json({ error: 'Session not found' }, { status: 404 });
  }

  const { error: employeeInsertError } = await supabase
    .from('practice_messages')
    .insert({ session_id: sessionId, role: 'employee', content: message });

  if (employeeInsertError) {
    return NextResponse.json({ error: 'Anthropic unavailable', details: 'DB write failed before Anthropic call' }, { status: 502 });
  }

  const anthropicMessages: { role: 'user' | 'assistant'; content: string }[] = [
    ...history.map((h) => ({
      role: h.role === 'ai_client' ? ('assistant' as const) : ('user' as const),
      content: h.content,
    })),
    { role: 'user' as const, content: message },
  ];

  const systemPrompt =
    `Ты играешь роль сложного клиента банка. Воспроизводи именно ту ситуацию где сотрудник провалился. Возражай, сомневайся, давай. Не облегчай задачу. Если сотрудник ответил правильно — признай это и завершай разговор с isResolved: true. Язык: ${language}. Отвечай строго в JSON без markdown обёртки: {"response": "реплика клиента", "isResolved": false}\n\nКонтекст ошибки: ` +
    mistakeContext;

  const anthropic = getAnthropicClient();
  let anthropicResponse: Awaited<ReturnType<typeof anthropic.messages.create>>;
  try {
    anthropicResponse = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt,
      messages: anthropicMessages,
    });
  } catch (err) {
    const error = err as Error;
    return NextResponse.json({ error: 'Anthropic unavailable', details: error.message }, { status: 502 });
  }

  if (anthropicResponse.content.length === 0) {
    return NextResponse.json({ error: 'Anthropic unavailable', details: 'Empty response content' }, { status: 502 });
  }

  const firstBlock = anthropicResponse.content[0];
  const rawText: string | null = firstBlock.type === 'text' ? firstBlock.text : null;

  if (rawText === null) {
    return NextResponse.json({ error: 'Anthropic unavailable', details: 'Empty response content' }, { status: 502 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: 'Failed to parse Anthropic response', raw: rawText }, { status: 500 });
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    typeof (parsed as Record<string, unknown>).response !== 'string' ||
    ((parsed as Record<string, unknown>).response as string).trim() === '' ||
    typeof (parsed as Record<string, unknown>).isResolved !== 'boolean'
  ) {
    return NextResponse.json({ error: 'Failed to parse Anthropic response', raw: rawText }, { status: 500 });
  }

  const result = parsed as { response: string; isResolved: boolean };

  const { error: aiInsertError } = await supabase
    .from('practice_messages')
    .insert({ session_id: sessionId, role: 'ai_client', content: result.response });

  if (aiInsertError) {
    console.error('Failed to persist AI message:', aiInsertError);
  }

  return NextResponse.json({ response: result.response, isResolved: result.isResolved }, { status: 200 });
}
