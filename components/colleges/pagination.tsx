import { ButtonLink } from "@/components/ui/button";

export function Pagination({
  page,
  totalPages,
  searchParams,
}: {
  page: number;
  totalPages: number;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  function href(nextPage: number) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (typeof value === "string" && key !== "page") {
        params.set(key, value);
      }
    }
    params.set("page", String(nextPage));
    return `/?${params.toString()}`;
  }

  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-sm text-slate-600">
        Page {page} of {totalPages}
      </p>
      <div className="flex gap-2">
        {page > 1 ? (
          <ButtonLink href={href(page - 1)} variant="secondary">
            Previous
          </ButtonLink>
        ) : null}
        {page < totalPages ? (
          <ButtonLink href={href(page + 1)} variant="secondary">
            Next
          </ButtonLink>
        ) : null}
      </div>
    </div>
  );
}
