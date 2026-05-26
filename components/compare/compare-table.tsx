import type { College } from "@prisma/client";
import { formatCurrency, formatRating } from "@/lib/utils";

const rows = [
  { label: "Location", getValue: (college: College) => college.location },
  { label: "Fees", getValue: (college: College) => formatCurrency(college.fees) },
  { label: "Rating", getValue: (college: College) => formatRating(college.rating) },
  { label: "Placements", getValue: (college: College) => college.placements },
];

export function CompareTable({ colleges }: { colleges: College[] }) {
  if (colleges.length < 2) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
        Select at least two colleges to compare fees, ratings, placements, and location.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="min-w-[720px] w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="w-40 px-4 py-3 font-semibold text-slate-700">Metric</th>
            {colleges.map((college) => (
              <th key={college.id} className="px-4 py-3 font-semibold text-slate-950">
                {college.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-slate-100 last:border-0">
              <th className="bg-slate-50 px-4 py-4 font-medium text-slate-700">{row.label}</th>
              {colleges.map((college) => (
                <td key={college.id} className="px-4 py-4 text-slate-700">
                  {row.getValue(college)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
