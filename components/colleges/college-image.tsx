"use client";

import Image from "next/image";
import { useState } from "react";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export function CollegeImage({
  src,
  alt,
  priority = false,
  sizes,
  className,
}: {
  src: string | null;
  alt: string;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-emerald-50 text-slate-500",
          className,
        )}
        aria-label={`${alt} image unavailable`}
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <GraduationCap className="h-10 w-10" aria-hidden="true" />
          <span className="px-4 text-sm font-medium">Campus image unavailable</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn("object-cover", className)}
      onError={() => setFailed(true)}
    />
  );
}
