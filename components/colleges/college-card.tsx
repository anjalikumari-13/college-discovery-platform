import type { College } from "@prisma/client";
import { MapPin, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SaveCollegeButton } from "@/components/colleges/save-college-button";
import { CollegeImage } from "@/components/colleges/college-image";
import { formatCurrency, formatRating } from "@/lib/utils";

export function CollegeCard({
  college,
  saved,
}: {
  college: College;
  saved: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#cbd5e1] hover:shadow-md">
      <div className="relative h-46 bg-[#e2e8f0]">
        <CollegeImage
          src={college.imageUrl}
          alt={college.name}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="space-y-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-semibold leading-snug text-[#0f172a]">{college.name}</h2>
            <span className="inline-flex items-center gap-1 rounded-md bg-[#e0f2fe] px-2 py-1 text-sm font-bold text-[#1d4ed8]">
              <Star className="h-4 w-4 fill-[#38bdf8] text-[#38bdf8]" aria-hidden="true" />
              {formatRating(college.rating)}
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1 text-sm font-medium text-[#64748b]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {college.location}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-[#e2e8f0] pt-4 text-sm">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#64748b]">Fees</p>
            <p className="mt-1 font-semibold text-[#0f172a]">{formatCurrency(college.fees)}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#64748b]">Placements</p>
            <p className="mt-1 line-clamp-2 font-semibold text-[#0f172a]">{college.placements}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ButtonLink href={`/colleges/${college.slug}`}>View details</ButtonLink>
          <SaveCollegeButton collegeId={college.id} initialSaved={saved} />
        </div>
      </div>
    </article>
  );
}
