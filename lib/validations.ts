import { z } from "zod";

const optionalNumber = z.preprocess((value) => {
  if (value === "" || value === undefined || value === null) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isNaN(parsed) ? value : parsed;
}, z.number().optional());

export const collegeSearchSchema = z.object({
  q: z.string().trim().max(80).optional().catch(undefined),
  location: z.string().trim().max(80).optional().catch(undefined),
  minFees: optionalNumber.pipe(z.number().int().min(0).optional()).catch(undefined),
  maxFees: optionalNumber.pipe(z.number().int().min(0).optional()).catch(undefined),
  minRating: optionalNumber.pipe(z.number().min(0).max(5).optional()).catch(undefined),
  page: optionalNumber.pipe(z.number().int().min(1).optional()).catch(1),
});

export const saveCollegeSchema = z.object({
  collegeId: z.string().cuid(),
});

export const compareSearchSchema = z.object({
  ids: z
    .string()
    .optional()
    .transform((value) =>
      value
        ? Array.from(new Set(value.split(",").map((id) => id.trim()).filter(Boolean))).slice(0, 3)
        : [],
    ),
});

export type CollegeSearchInput = z.infer<typeof collegeSearchSchema>;
