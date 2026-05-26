import { notFound } from "next/navigation";
import { MapPin, Star } from "lucide-react";
import { getCollegeBySlug } from "@/actions/colleges/queries";
import { getSavedCollegeIds } from "@/actions/saved/actions";
import { CollegeImage } from "@/components/colleges/college-image";
import { SaveCollegeButton } from "@/components/colleges/save-college-button";
import { formatCurrency, formatRating } from "@/lib/utils";

export default async function CollegeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const college = await getCollegeBySlug(slug);

  if (!college) {
    notFound();
  }

  const savedIds = await getSavedCollegeIds();

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="relative h-72 bg-slate-100">
          <CollegeImage src={college.imageUrl} alt={college.name} priority sizes="100vw" />
        </div>
        <div className="grid gap-6 p-6 lg:grid-cols-[1fr_280px]">
          <div className="space-y-4">
            <div>
              <p className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {college.location}
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-950">{college.name}</h1>
            </div>
            <p className="leading-7 text-slate-700">{college.description}</p>
          </div>
          <aside className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div>
              <p className="text-sm text-slate-500">Rating</p>
              <p className="flex items-center gap-2 text-2xl font-semibold text-slate-950">
                <Star className="h-5 w-5 fill-amber-500 text-amber-500" aria-hidden="true" />
                {formatRating(college.rating)}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Fees</p>
              <p className="text-lg font-semibold text-slate-950">{formatCurrency(college.fees)}</p>
            </div>
            <SaveCollegeButton collegeId={college.id} initialSaved={savedIds.has(college.id)} />
          </aside>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-950">Overview</h2>
          <p className="mt-3 leading-7 text-slate-700">{college.description}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-950">Placements</h2>
          <p className="mt-3 leading-7 text-slate-700">{college.placements}</p>
        </div>
      </section>
    </div>
  );
}
