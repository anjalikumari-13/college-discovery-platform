"use client";

import { useState, useTransition } from "react";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleSavedCollege } from "@/actions/saved/actions";

export function SaveCollegeButton({
  collegeId,
  initialSaved,
}: {
  collegeId: string;
  initialSaved: boolean;
}) {
  const [saved, setSaved] = useState(initialSaved);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onToggle() {
    setMessage(null);
    startTransition(async () => {
      const result = await toggleSavedCollege({ collegeId });

      if (result.ok) {
        setSaved(result.data.saved);
        setMessage(result.message ?? null);
        return;
      }

      setMessage(result.error);
    });
  }

  return (
    <div className="space-y-2">
      <SignedIn>
        <Button onClick={onToggle} disabled={isPending} variant={saved ? "secondary" : "primary"}>
          {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          {isPending ? "Updating..." : saved ? "Saved" : "Save college"}
        </Button>
      </SignedIn>
      <SignedOut>
        <SignInButton mode="modal">
          <Button>
            <Bookmark className="h-4 w-4" />
            Sign in to save
          </Button>
        </SignInButton>
      </SignedOut>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </div>
  );
}
