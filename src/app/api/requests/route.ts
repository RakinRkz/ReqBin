import { NextResponse } from 'next/server';
import { getAllRequests } from '@/lib/store';

export async function GET() {
  const requests = getAllRequests();
  return NextResponse.json(requests);
}
