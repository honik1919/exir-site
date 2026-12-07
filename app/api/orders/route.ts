import { NextRequest, NextResponse } from 'next/server';
import { processOrderSubmission } from '@/lib/order-service';

export const dynamic = 'force-static';

function extractClientIp(req: NextRequest): string {
  const cfIp = req.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const turnstileToken =
      typeof body?.turnstileToken === 'string' ? body.turnstileToken : undefined;

    const result = await processOrderSubmission({
      payload: body,
      turnstileToken,
      clientIp: extractClientIp(req),
    });

    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error || 'request_failed' },
        { status: result.status }
      );
    }

    return NextResponse.json(
      { ok: true, mode: result.mode },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'invalid_request_body' },
      { status: 400 }
    );
  }
}
