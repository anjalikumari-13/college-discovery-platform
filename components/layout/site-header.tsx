import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Bookmark, GraduationCap, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#e2e8f0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 font-semibold text-[#0f172a]">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-[#2563eb] text-white">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-base leading-tight">CollegeFinder</span>
            <span className="hidden text-xs font-medium text-[#64748b] sm:block">
              Indian admissions guide
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/compare"
            className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-[#475569] hover:bg-[#e0f2fe]"
          >
            <Scale className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Compare</span>
          </Link>
          <SignedIn>
            <Link
              href="/saved"
              className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-[#475569] hover:bg-[#e0f2fe]"
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Saved</span>
            </Link>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="ghost">Sign in</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button className="hidden sm:inline-flex">Sign up</Button>
            </SignUpButton>
          </SignedOut>
        </nav>
      </div>
    </header>
  );
}
