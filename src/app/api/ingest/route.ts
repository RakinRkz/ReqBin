import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limiter';
import { addRequest } from '@/lib/store';

export async function POST(req: NextRequest) {
  const ip = req.ip ?? req.headers.get('x-forwarded-for') ?? 'unknown';
  console.log(`[API] Incoming request from IP: ${ip}`);

  if (!checkRateLimit(ip)) {
    console.log(`[API] Rate limit exceeded for IP: ${ip}`);
    return new NextResponse('Too Many Requests', { status: 429 });
  }

  let body;
  try {
    body = await req.json();
    console.log('[API] Request body parsed:', body);
  } catch (error) {
    console.log('[API] No valid JSON body found, storing empty object.');
    body = {};
  }
  
  const headers: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headers[key] = value;
  });
  console.log('[API] Request headers:', headers);

  const newRequest = addRequest(body, headers, ip);
  console.log('[API] Request stored with ID:', newRequest.id);


  return NextResponse.json(
    { message: 'Request captured', id: newRequest.id },
    { status: 201 }
  );
}
