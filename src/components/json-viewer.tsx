export function JsonViewer({ data }: { data: any }) {
  return (
    <pre className="overflow-x-auto rounded-lg bg-muted p-4 font-code text-sm text-foreground">
      <code>{JSON.stringify(data, null, 2)}</code>
    </pre>
  );
}
