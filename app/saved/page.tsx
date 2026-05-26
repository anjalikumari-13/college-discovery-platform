import { CollegeCard } from "@/components/colleges/college-card";
import { EmptyState } from "@/components/ui/empty-state";
import { getSavedCollegesForCurrentUser } from "@/actions/saved/actions";

export default async function SavedPage() {
  const colleges = await getSavedCollegesForCurrentUser();

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold text-slate-950">Saved colleges</h1>
        <p className="max-w-2xl text-slate-600">
          Review the colleges you saved while researching applications.
        </p>
      </section>

      {colleges.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {colleges.map((college) => (
            <CollegeCard key={college.id} college={college} saved />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No saved colleges yet"
          description="Save colleges from the listing or detail pages after signing in."
        />
      )}
    </div>
  );
}
