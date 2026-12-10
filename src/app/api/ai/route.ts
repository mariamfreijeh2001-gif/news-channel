import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { getStaffUser } from '@/lib/admin/session';
import { AI_TASKS, aiConfigured, runAiTask } from '@/lib/ai/assistant';
import { createSessionClient } from '@/lib/supabase/server';

const schema = z.object({
  task: z.enum(AI_TASKS),
  text: z.string().min(1).max(120_000),
  sourceLocale: z.enum(['en', 'ar']).optional(),
  targetLocale: z.enum(['en', 'ar']).optional(),
  articleId: z.string().uuid().optional(),
});

export const maxDuration = 60;

/** Staff-only. Suggestions are returned to the editor, never written automatically. */
export async function POST(request: NextRequest) {
  const user = await getStaffUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!aiConfigured()) return NextResponse.json({ error: 'AI assistant is not configured (ANTHROPIC_API_KEY).' }, { status: 503 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  try {
    const result = await runAiTask(parsed.data.task, parsed.data);
    const supabase = await createSessionClient();
    await supabase.from('activity_logs').insert({ action: `ai:${parsed.data.task}`, entity_type: 'article', entity_id: parsed.data.articleId ?? null, summary: `${result.model} · ${parsed.data.text.length} chars in` });
    return NextResponse.json({ ...result, disclaimer: 'AI suggestion. Verify facts and edit before use.' });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
