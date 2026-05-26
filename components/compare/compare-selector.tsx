"use client";

import { useRouter, useSearchParams } from "next/navigation";

type CollegeOption = {
  id: string;
  name: string;
  location: string;
};

export function CompareSelector({
  colleges,
  selectedIds,
}: {
  colleges: CollegeOption[];
  selectedIds: string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const slots = [0, 1, 2];

  function updateSlot(index: number, value: string) {
    const next = [...selectedIds];
    next[index] = value;
    const unique = Array.from(new Set(next.filter(Boolean))).slice(0, 3);
    const params = new URLSearchParams(searchParams.toString());

    if (unique.length > 0) {
      params.set("ids", unique.join(","));
    } else {
      params.delete("ids");
    }

    router.replace(`/compare?${params.toString()}`);
  }

  return (
    <div className="grid gap-3 md:grid-cols-3">
      {slots.map((slot) => (
        <label key={slot} className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">College {slot + 1}</span>
          <select
            value={selectedIds[slot] ?? ""}
            onChange={(event) => updateSlot(slot, event.target.value)}
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-slate-950"
          >
            <option value="">Select a college</option>
            {colleges.map((college) => (
              <option
                key={college.id}
                value={college.id}
                disabled={selectedIds.includes(college.id) && selectedIds[slot] !== college.id}
              >
                {college.name} - {college.location}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}
