import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limiter';
import { addRequest } from '@/lib/store';

export async function POST(req: NextRequest) {
  const ip = req.ip ?? req.headers.get('x-forwarded-for') ?? 'unknown';

  if (!checkRateLimit(ip)) {
    return new NextResponse('Too Many Requests', { status: 429 });
  }

  let body;
  try {
    body = await req.json();
  } catch (error) {
    // If body is empty or not valid JSON, we'll store an empty object.
    body = {};
  }
  
  const headers: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const newRequest = addRequest(body, headers, ip);

  return NextResponse.json(
    { message: 'Request captured', id: newRequest.id },
    { status: 201 }
  );
}
