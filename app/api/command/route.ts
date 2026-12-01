import { NextResponse } from 'next/server';
import { ultimatumAgentAction } from '@/ai/flows/ultimatum-agent-action';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { command, userId, attachments } = body;

    if (!command || typeof command !== 'string') {
      return NextResponse.json(
        { error: 'Missing or invalid command parameter.' },
        { status: 400 }
      );
    }

    const effectiveUserId = userId || 'anonymous-user';
    const result = await ultimatumAgentAction({
      command,
      userId: effectiveUserId,
      attachments: attachments || [],
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('[API /api/command] Execution failed:', error);
    return NextResponse.json(
      {
        error: error?.message || 'Failed to process command',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
