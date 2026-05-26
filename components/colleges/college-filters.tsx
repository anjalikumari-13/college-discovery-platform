"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

export function CollegeFilters({ locations }: { locations: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [location, setLocation] = useState(searchParams.get("location") ?? "");
  const [maxFees, setMaxFees] = useState(searchParams.get("maxFees") ?? "");
  const [minRating, setMinRating] = useState(searchParams.get("minRating") ?? "");

  function applyFilters(nextFilters: {
    q?: string;
    location?: string;
    maxFees?: string;
    minRating?: string;
  }) {
    const params = new URLSearchParams();
    const nextQuery = nextFilters.q ?? query;
    const nextLocation = nextFilters.location ?? location;
    const nextMaxFees = nextFilters.maxFees ?? maxFees;
    const nextMinRating = nextFilters.minRating ?? minRating;

    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    }

    if (nextLocation) {
      params.set("location", nextLocation);
    }

    if (nextMaxFees) {
      params.set("maxFees", nextMaxFees);
    }

    if (nextMinRating) {
      params.set("minRating", nextMinRating);
    }

    const queryString = params.toString();
    startTransition(() => {
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
      router.refresh();
    });
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      applyFilters({ q: query });
    }, 350);

    return () => window.clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div className="rounded-lg border border-[#cbd5e1] bg-[#f8fafc] p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <label className="relative block">
          <span className="sr-only">Search colleges</span>
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#94a3b8]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or city"
            className="h-11 w-full rounded-md border border-[#cbd5e1] bg-white pl-9 pr-3 text-sm text-[#0f172a] outline-none transition placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]"
          />
        </label>
        <label>
          <span className="sr-only">Location</span>
          <select
            value={location}
            onChange={(event) => {
              setLocation(event.target.value);
              applyFilters({ location: event.target.value });
            }}
            className="h-11 w-full rounded-md border border-[#cbd5e1] bg-white px-3 text-sm text-[#0f172a] outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]"
          >
            <option value="">All locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Maximum fees</span>
          <select
            value={maxFees}
            onChange={(event) => {
              setMaxFees(event.target.value);
              applyFilters({ maxFees: event.target.value });
            }}
            className="h-11 w-full rounded-md border border-[#cbd5e1] bg-white px-3 text-sm text-[#0f172a] outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]"
          >
            <option value="">Any fees</option>
            <option value="500000">Up to Rs. 5L</option>
            <option value="1000000">Up to Rs. 10L</option>
            <option value="2000000">Up to Rs. 20L</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Minimum rating</span>
          <select
            value={minRating}
            onChange={(event) => {
              setMinRating(event.target.value);
              applyFilters({ minRating: event.target.value });
            }}
            className="h-11 w-full rounded-md border border-[#cbd5e1] bg-white px-3 text-sm text-[#0f172a] outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]"
          >
            <option value="">Any rating</option>
            <option value="4">4.0+</option>
            <option value="4.3">4.3+</option>
            <option value="4.6">4.6+</option>
          </select>
        </label>
      </div>
      {isPending ? <p className="mt-3 text-sm text-[#64748b]">Updating results...</p> : null}
    </div>
  );
}
