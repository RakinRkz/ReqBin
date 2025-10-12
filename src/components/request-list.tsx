'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { ArrowRight, Clock, Inbox } from 'lucide-react';

import type { IngestedRequest } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function RequestList({
  initialRequests: requests,
}: {
  initialRequests: IngestedRequest[];
}) {
  const router = useRouter();

  console.log(`[RequestList] Client component rendered with ${requests.length} initial requests.`);

  useEffect(() => {
    console.log('[RequestList] Setting up interval to refresh every 5 seconds.');
    const interval = setInterval(() => {
      console.log('[RequestList] Refreshing router...');
      router.refresh();
    }, 5000); // Poll every 5 seconds

    return () => {
      console.log('[RequestList] Clearing interval.');
      clearInterval(interval);
    }
  }, [router]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Incoming Requests</CardTitle>
        <CardDescription>
          New requests will appear here automatically. Requests are cleared after 10
          minutes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {requests.length > 0 ? (
          <div className="flex flex-col gap-3">
            {requests.map((req) => (
              <Link
                href={`/request/${req.id}`}
                key={req.id}
                className="block rounded-lg border transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center justify-between p-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <div className="font-mono text-sm font-medium text-primary">
                      {req.id.split('-')[0]}...
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>
                        {formatDistanceToNow(new Date(req.timestamp), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-8 text-center">
            <Inbox className="h-12 w-12 text-muted-foreground" />
            <h3 className="text-xl font-semibold">No requests yet</h3>
            <p className="text-muted-foreground">
              Send a POST request to your endpoint to get started.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
