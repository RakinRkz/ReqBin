import { getAllRequests } from '@/lib/store';
import { RequestList } from '@/components/request-list';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { TestRequestButton } from '@/components/test-request-button';

export default function HomePage() {
  const requests = getAllRequests();
  console.log(`[HomePage] Server component rendered. Found ${requests.length} requests.`);
  const endpoint = '/api/ingest';
  const exampleUrl = `https://<your-app-url>${endpoint}`;

  return (
    <div className="container relative py-6 md:py-10">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <div className="flex flex-col items-start gap-2">
          <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-4xl">
            Welcome to RequestBin
          </h1>
          <p className="text-lg text-muted-foreground">
            Inspect incoming JSON payloads in real-time.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Endpoint</CardTitle>
            <CardDescription>
              Send a POST request with a JSON body to this endpoint, or use the
              button below to send a sample.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-semibold">URL</p>
              <pre className="mt-1 overflow-x-auto rounded-md bg-muted p-3 font-code text-sm text-foreground">
                <code>{endpoint}</code>
              </pre>
            </div>
            <div>
              <p className="font-semibold">Example (cURL)</p>
              <pre className="mt-1 overflow-x-auto rounded-md bg-muted p-3 font-code text-sm text-foreground">
                <code>{`curl -X POST -H "Content-Type: application/json" -d '{"hello": "world"}' ${exampleUrl}`}</code>
              </pre>
            </div>
            <TestRequestButton />
          </CardContent>
        </Card>

        <RequestList initialRequests={requests} />
      </div>
    </div>
  );
}
