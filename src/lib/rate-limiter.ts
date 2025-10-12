const requests = new Map<string, { count: number; startTime: number }>();
const LIMIT = 10;
const WINDOW_MS = 1000; // 1 second

export function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = requests.get(ip);

  if (!record) {
    requests.set(ip, { count: 1, startTime: now });
    return true;
  }

  if (now - record.startTime > WINDOW_MS) {
    requests.set(ip, { count: 1, startTime: now });
    return true;
  }

  if (record.count < LIMIT) {
    record.count++;
    return true;
  }

  return false;
}
