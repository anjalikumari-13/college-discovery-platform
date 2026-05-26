export type ActionResult<T = undefined> =
  | { ok: true; data: T; message?: string }
  | { ok: false; error: string };

export type CollegeListSearchParams = {
  q?: string;
  location?: string;
  minFees?: string;
  maxFees?: string;
  minRating?: string;
  page?: string;
};
