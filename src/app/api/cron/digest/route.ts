import { NextResponse, type NextRequest } from 'next/server';
import { verifyCronAuth } from '@/lib/server/request';
import { sendScheduledIssues } from '@/lib/newsletter/deliver';

/** Sends newsletter issues whose `scheduled_for` has passed. */
export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const result = await sendScheduledIssues();
  return NextResponse.json(result);
}
