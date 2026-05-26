"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { saveCollegeSchema } from "@/lib/validations";
import type { ActionResult } from "@/types/college";

async function getOrCreateCurrentUser() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const clerkUser = await currentUser();
  const email = clerkUser?.emailAddresses[0]?.emailAddress;

  if (!email) {
    return null;
  }

  return prisma.user.upsert({
    where: { clerkId: userId },
    update: {
      email,
      name: clerkUser?.fullName ?? clerkUser?.firstName ?? null,
    },
    create: {
      clerkId: userId,
      email,
      name: clerkUser?.fullName ?? clerkUser?.firstName ?? null,
    },
  });
}

export async function toggleSavedCollege(input: unknown): Promise<ActionResult<{ saved: boolean }>> {
  const parsed = saveCollegeSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Invalid save request." };
  }

  try {
    const user = await getOrCreateCurrentUser();

    if (!user) {
      return { ok: false, error: "Please sign in to save colleges." };
    }

    const college = await prisma.college.findUnique({
      where: { id: parsed.data.collegeId },
      select: { id: true, slug: true },
    });

    if (!college) {
      return { ok: false, error: "College not found." };
    }

    const existing = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId: user.id,
          collegeId: college.id,
        },
      },
    });

    if (existing) {
      await prisma.savedCollege.delete({ where: { id: existing.id } });
      revalidatePath("/");
      revalidatePath(`/colleges/${college.slug}`);
      revalidatePath("/saved");
      return { ok: true, data: { saved: false }, message: "Removed from saved colleges." };
    }

    await prisma.savedCollege.create({
      data: {
        userId: user.id,
        collegeId: college.id,
      },
    });

    revalidatePath("/");
    revalidatePath(`/colleges/${college.slug}`);
    revalidatePath("/saved");
    return { ok: true, data: { saved: true }, message: "College saved." };
  } catch {
    return { ok: false, error: "Could not update saved college. Please try again." };
  }
}

export async function getSavedCollegeIds() {
  const { userId } = await auth();

  if (!userId) {
    return new Set<string>();
  }

  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
    select: {
      savedColleges: {
        select: { collegeId: true },
      },
    },
  });

  return new Set(user?.savedColleges.map((saved) => saved.collegeId) ?? []);
}

export async function getSavedCollegesForCurrentUser() {
  const { userId } = await auth();

  if (!userId) {
    return [];
  }

  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
    include: {
      savedColleges: {
        include: { college: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return user?.savedColleges.map((saved) => saved.college) ?? [];
}
