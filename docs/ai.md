# RequestBin - AI Reference Documentation

## Project Overview

**RequestBin** is a Next.js 15 application that allows users to inspect incoming JSON payloads in real-time. It acts as a webhook debugger / HTTP request inspector - users send POST requests to an endpoint and can view the captured data in a dashboard.

## Tech Stack

- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Date Formatting**: date-fns
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Homepage with endpoint info + request list
│   ├── layout.tsx                  # Root layout
│   ├── api/
│   │   ├── ingest/route.ts         # POST endpoint to capture requests
│   │   └── requests/route.ts       # GET endpoint to fetch all requests
│   └── request/[id]/
│       └── page.tsx                # Request detail page
├── components/
│   ├── request-list.tsx            # Client component - polls & displays requests
│   ├── test-request-button.tsx     # Button to send sample POST request
│   ├── json-viewer.tsx             # Formatted JSON display
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── store.ts                    # In-memory request storage
│   ├── rate-limiter.ts             # IP-based rate limiting (10 req/sec)
│   ├── types.ts                    # TypeScript types
│   └── utils.ts                    # Utility functions
└── hooks/
    └── use-toast.ts                # Toast notification hook
```

## Core Features

### 1. Request Ingestion (`/api/ingest`)
- **Method**: POST
- **Function**: Captures JSON payloads, headers, and source IP
- **Rate Limiting**: Max 10 requests/second per IP
- **Response**: `{ message: 'Request captured', id: '<uuid>' }`

### 2. Request Retrieval (`/api/requests`)
- **Method**: GET
- **Function**: Returns all stored requests sorted by timestamp (newest first)

### 3. Request List (`RequestList` component)
- Client component that polls `/api/requests` every 5 seconds
- Displays request ID (truncated) and relative timestamp
- Links to individual request detail pages

### 4. Request Detail Page (`/request/[id]`)
- Shows full request details: ID, timestamp, source IP
- Tabs for viewing JSON body and headers
- **Note**: Uses Next.js 15 async params: `params` is a Promise and must be awaited

### 5. Test Request Button
- Sends a sample POST request to `/api/ingest`
- Shows toast notification on success/failure

## Data Model

```typescript
type IngestedRequest = {
  id: string;           // UUID
  timestamp: number;    // Unix timestamp (ms)
  data: any;            // JSON payload
  headers: Record<string, string>;
  ip: string;
};
```

## Storage

### Current Implementation (In-Memory)
- Uses a `Map<string, IngestedRequest>` stored on the global object
- Requests auto-expire after 10 minutes (cleanup runs every 60 seconds)
- Data persists across hot-reloads in development (via `globalForStore`)
- **Data is lost on server restart**

### ⚠️ Serverless Deployment Issue
The in-memory store **does NOT work** on serverless platforms (Netlify, Vercel, etc.) because:
1. Each function invocation may use a different instance
2. Instances don't share memory
3. Cold starts create empty stores

**Solution needed**: Replace with a persistent database (Redis, PostgreSQL, Firebase, etc.)

## Rate Limiting

- **Limit**: 10 requests per second per IP
- **Implementation**: Sliding window counter in `rate-limiter.ts`
- **Response on limit**: HTTP 429 "Too Many Requests"
- **Same serverless issue applies** - rate limiter state is also in-memory

## Key Code Patterns

### Next.js 15 Async Params
Dynamic route params are now Promises in Next.js 15:
```typescript
// Before (Next.js 14)
export default async function Page({ params }: { params: { id: string } }) {
  const request = getRequest(params.id);
}

// After (Next.js 15)
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const request = getRequest(id);
}
```

### Client-Side Polling
The `RequestList` component fetches data on mount and every 5 seconds:
```typescript
useEffect(() => {
  async function fetchRequests() {
    const res = await fetch('/api/requests');
    if (res.ok) setRequests(await res.json());
  }
  fetchRequests();
  const interval = setInterval(fetchRequests, 5000);
  return () => clearInterval(interval);
}, []);
```

## Running the Project

```bash
# Development
npm run dev          # Runs on port 9002 with Turbopack

# Production
npm run build
npm run start
```

## Known Issues & TODOs

1. **Serverless compatibility**: Need to replace in-memory store with persistent storage
2. **Rate limiter persistence**: Same issue as storage - needs external state
3. **No authentication**: Anyone can view/capture requests
4. **No request filtering/search**: Would be useful for high-volume usage
5. **No request deletion**: Users cannot manually delete requests

## Related Files

- `docs/blueprint.md` - Original feature requirements and style guidelines
- `apphosting.yaml` - Firebase App Hosting configuration
