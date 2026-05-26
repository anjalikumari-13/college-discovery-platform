import { CollegeCard } from "@/components/colleges/college-card";
import { CollegeFilters } from "@/components/colleges/college-filters";
import { Pagination } from "@/components/colleges/pagination";
import { EmptyState } from "@/components/ui/empty-state";
import { getCollegeLocations, getColleges } from "@/actions/colleges/queries";
import { getSavedCollegeIds } from "@/actions/saved/actions";
import type { CollegeListSearchParams } from "@/types/college";
import { BookOpenCheck, MapPinned, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<CollegeListSearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const [result, locations, savedIds] = await Promise.all([
    getColleges(resolvedSearchParams),
    getCollegeLocations(),
    getSavedCollegeIds(),
  ]);

  return (
    <div className="space-y-7">
      <section className="grid gap-6 rounded-lg border border-[#e2e8f0] bg-white p-5 shadow-sm md:grid-cols-[1fr_300px] md:p-7">
        <div className="max-w-3xl space-y-4">
          <p className="inline-flex items-center gap-2 rounded-md bg-[#eff6ff] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1d4ed8]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            College discovery
          </p>
          <h1 className="text-3xl font-semibold leading-tight tracking-normal text-[#0f172a] sm:text-5xl">
            Choose colleges with calm, comparable facts.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-[#64748b]">
            Search Indian colleges, compare fees and placements, and save a focused shortlist when
            you are ready to apply.
          </p>
        </div>
        <div className="grid content-end gap-3 text-sm text-[#475569]">
          <div className="flex items-center gap-3 rounded-md border border-[#e2e8f0] bg-white px-4 py-3">
            <MapPinned className="h-5 w-5 text-[#2563eb]" aria-hidden="true" />
            Location, fees, rating, placements
          </div>
          <div className="flex items-center gap-3 rounded-md border border-[#e2e8f0] bg-white px-4 py-3">
            <BookOpenCheck className="h-5 w-5 text-[#2563eb]" aria-hidden="true" />
            Built for shortlisting, not noise
          </div>
        </div>
      </section>

      <CollegeFilters locations={locations} />

      {result.items.length > 0 ? (
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-[#64748b]">{result.total} colleges found</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {result.items.map((college) => (
              <CollegeCard key={college.id} college={college} saved={savedIds.has(college.id)} />
            ))}
          </div>
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            searchParams={resolvedSearchParams}
          />
        </section>
      ) : (
        <EmptyState
          title="No colleges match your filters"
          description="Try changing the search text, fees range, rating, or location filter."
        />
      )}
    </div>
  );
}
