import { randomUUID } from 'crypto';
import type { IngestedRequest } from './types';

// This is a simple in-memory store. Data will be lost on server restart.
const requests = new Map<string, IngestedRequest>();
const EXPIRATION_MS = 10 * 60 * 1000; // 10 minutes

export function addRequest(
  data: any,
  headers: Record<string, string>,
  ip: string
): IngestedRequest {
  const id = randomUUID();
  const newRequest: IngestedRequest = {
    id,
    timestamp: Date.now(),
    data,
    headers,
    ip,
  };
  requests.set(id, newRequest);
  console.log(`[Store] Added request ${id}. Total requests: ${requests.size}`);
  return newRequest;
}

export function getRequest(id: string): IngestedRequest | undefined {
  console.log(`[Store] Getting request with ID: ${id}`);
  return requests.get(id);
}

export function getAllRequests(): IngestedRequest[] {
  console.log(`[Store] Getting all ${requests.size} requests.`);
  return Array.from(requests.values()).sort((a, b) => b.timestamp - a.timestamp);
}

function clearOldRequests() {
  const now = Date.now();
  let clearedCount = 0;
  for (const [id, request] of requests.entries()) {
    if (now - request.timestamp > EXPIRATION_MS) {
      requests.delete(id);
      clearedCount++;
    }
  }
  if (clearedCount > 0) {
    console.log(`[Store] Cleared ${clearedCount} old requests.`);
  }
}

// Periodically clean up old requests every minute
console.log('[Store] Initializing request store and cleanup interval.');
setInterval(clearOldRequests, 60 * 1000);
