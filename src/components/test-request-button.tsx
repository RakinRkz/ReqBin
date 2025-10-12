"use client";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";
import { useRouter } from "next/navigation";

export function TestRequestButton() {
  const { toast } = useToast();
  const router = useRouter();

  const sendTestRequest = async () => {
    console.log("[TestButton] Sending test request...");
    try {
      const response = await fetch("/api/ingest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ hello: "from the test button!" }),
      });

      console.log("[TestButton] API response status:", response.status);

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      console.log("[TestButton] API response data:", data);

      toast({
        title: "Test Request Sent!",
        description: `Request captured with ID: ${data.id.substring(0, 8)}...`,
      });
      router.refresh();
      console.log("[TestButton] Router refreshed.");
    } catch (error) {
      console.error("[TestButton] Failed to send test request:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "Could not send the test request.",
      });
    }
  };

  return (
    <Button onClick={sendTestRequest} className="w-full sm:w-auto">
      <Rocket className="mr-2 h-4 w-4" />
      Send Test Request
    </Button>
  );
}
