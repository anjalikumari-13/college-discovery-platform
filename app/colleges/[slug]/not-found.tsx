import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
      <h1 className="text-xl font-semibold text-slate-950">College not found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The college you are looking for may have been removed or the link is incorrect.
      </p>
      <ButtonLink href="/" className="mt-5">
        Browse colleges
      </ButtonLink>
    </div>
  );
}
