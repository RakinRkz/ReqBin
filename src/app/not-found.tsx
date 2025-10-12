import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <AlertTriangle className="h-16 w-16 text-destructive" />
      <h2 className="text-3xl font-bold">404 - Not Found</h2>
      <p className="max-w-md text-muted-foreground">
        The request you are looking for does not exist or may have expired. Requests are cleared after 10 minutes.
      </p>
      <Button asChild>
        <Link href="/">Return to Dashboard</Link>
      </Button>
    </div>
  );
}
