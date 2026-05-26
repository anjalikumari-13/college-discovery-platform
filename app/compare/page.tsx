import { CompareSelector } from "@/components/compare/compare-selector";
import { CompareTable } from "@/components/compare/compare-table";
import { getAllCollegesForSelect, getCompareColleges } from "@/actions/colleges/queries";
import { compareSearchSchema } from "@/lib/validations";

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const parsed = compareSearchSchema.safeParse(resolvedSearchParams);
  const selectedIds = parsed.success ? parsed.data.ids : [];
  const [options, selectedColleges] = await Promise.all([
    getAllCollegesForSelect(),
    getCompareColleges(selectedIds),
  ]);

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold text-slate-950">Compare colleges</h1>
        <p className="max-w-2xl text-slate-600">
          Select two or three colleges to compare fees, rating, placements, and location side by side.
        </p>
      </section>
      <CompareSelector colleges={options} selectedIds={selectedIds} />
      <CompareTable colleges={selectedColleges} />
    </div>
  );
}
