"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="rounded-lg border border-red-200 bg-white p-8 text-center">
      <h1 className="text-xl font-semibold text-slate-950">Something went wrong</h1>
      <p className="mt-2 text-sm text-slate-600">
        We could not load college data. Please try again.
      </p>
      <Button onClick={reset} className="mt-5">
        Retry
      </Button>
    </div>
  );
}
