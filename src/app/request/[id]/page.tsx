'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, Clock, Fingerprint, Loader2 } from 'lucide-react';
import type { IngestedRequest } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JsonViewer } from '@/components/json-viewer';
import { Button } from '@/components/ui/button';

export default function RequestPage() {
  const params = useParams();
  const id = params.id as string;
  const [request, setRequest] = useState<IngestedRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchRequest() {
      try {
        const res = await fetch(`/api/requests/${id}`);
        if (res.ok) {
          const data = await res.json();
          setRequest(data);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error('Failed to fetch request:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchRequest();
  }, [id]);

  if (loading) {
    return (
      <div className="container relative py-6 md:py-10">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center gap-4 py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="text-muted-foreground">Loading request...</p>
        </div>
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="container relative py-6 md:py-10">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center gap-4 py-20">
          <h1 className="text-2xl font-bold">Request Not Found</h1>
          <p className="text-muted-foreground">
            This request may have expired or does not exist.
          </p>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to all requests
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const formattedTimestamp = format(
    new Date(request.timestamp),
    "MMMM d, yyyy 'at' hh:mm:ss a"
  );

  return (
    <div className="container relative py-6 md:py-10">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <div>
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to all requests
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="font-mono text-xl md:text-2xl">
              Request: {request.id}
            </CardTitle>
            <CardDescription className="flex flex-col gap-2 pt-2 sm:flex-row sm:items-center">
              <span className="flex items-center">
                <Clock className="mr-2 h-4 w-4" /> {formattedTimestamp}
              </span>
              <span className="hidden sm:inline">|</span>
              <span className="flex items-center">
                <Fingerprint className="mr-2 h-4 w-4" /> Source IP: {request.ip}
              </span>
            </CardDescription>
          </CardHeader>
        </Card>

        <Tabs defaultValue="body" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="body">Body</TabsTrigger>
            <TabsTrigger value="headers">Headers</TabsTrigger>
          </TabsList>
          <TabsContent value="body">
            <Card>
              <CardHeader>
                <CardTitle>JSON Payload</CardTitle>
              </CardHeader>
              <CardContent>
                <JsonViewer data={request.data} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="headers">
            <Card>
              <CardHeader>
                <CardTitle>Request Headers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-hidden rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[200px]">Header</TableHead>
                        <TableHead>Value</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {Object.entries(request.headers).map(([key, value]) => (
                        <TableRow key={key}>
                          <TableCell className="font-medium">{key}</TableCell>
                          <TableCell className="font-mono break-all">{value}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
