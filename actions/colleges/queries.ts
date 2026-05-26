import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { collegeSearchSchema } from "@/lib/validations";

const PAGE_SIZE = 6;

export async function getCollegeLocations() {
  const locations = await prisma.college.findMany({
    select: { location: true },
    distinct: ["location"],
    orderBy: { location: "asc" },
  });

  return locations.map((item) => item.location);
}

export async function getColleges(searchParams: unknown) {
  const filters = collegeSearchSchema.parse(searchParams);

  const where: Prisma.CollegeWhereInput = {
    AND: [
      filters.q
        ? {
            OR: [
              { name: { contains: filters.q, mode: "insensitive" } },
              { slug: { contains: filters.q, mode: "insensitive" } },
              { location: { contains: filters.q, mode: "insensitive" } },
            ],
          }
        : {},
      filters.location ? { location: filters.location } : {},
      filters.minFees !== undefined ? { fees: { gte: filters.minFees } } : {},
      filters.maxFees !== undefined ? { fees: { lte: filters.maxFees } } : {},
      filters.minRating !== undefined ? { rating: { gte: filters.minRating } } : {},
    ],
  };

  const page = filters.page ?? 1;
  const [items, total] = await Promise.all([
    prisma.college.findMany({
      where,
      orderBy: [{ rating: "desc" }, { name: "asc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.college.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageSize: PAGE_SIZE,
    totalPages: Math.max(Math.ceil(total / PAGE_SIZE), 1),
    filters,
  };
}

export async function getCollegeBySlug(slug: string) {
  return prisma.college.findUnique({
    where: { slug },
  });
}

export async function getCompareColleges(ids: string[]) {
  if (ids.length === 0) {
    return [];
  }

  return prisma.college.findMany({
    where: { id: { in: ids } },
    orderBy: { name: "asc" },
  });
}

export async function getAllCollegesForSelect() {
  return prisma.college.findMany({
    select: { id: true, name: true, location: true },
    orderBy: { name: "asc" },
  });
}
