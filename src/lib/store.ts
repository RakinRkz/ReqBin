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
  return newRequest;
}

export function getRequest(id: string): IngestedRequest | undefined {
  return requests.get(id);
}

export function getAllRequests(): IngestedRequest[] {
  return Array.from(requests.values()).sort((a, b) => b.timestamp - a.timestamp);
}

function clearOldRequests() {
  const now = Date.now();
  for (const [id, request] of requests.entries()) {
    if (now - request.timestamp > EXPIRATION_MS) {
      requests.delete(id);
    }
  }
}

// Periodically clean up old requests every minute
setInterval(clearOldRequests, 60 * 1000);
