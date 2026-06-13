import { auth, clerkClient } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";
import type { Role } from "@/lib/constants";

export async function getCurrentUser() {
  const { userId } = await auth();
  if (!userId) return null;

  let user = await prisma.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) {
    try {
      const client = await clerkClient();
      const clerkUser = await client.users.getUser(userId);
      const primaryEmail = clerkUser.emailAddresses?.[0]?.emailAddress || "";
      user = await prisma.user.create({
        data: {
          clerkId: userId,
          email: primaryEmail,
          name: [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || "User",
          avatarUrl: clerkUser.imageUrl,
          role: (clerkUser.publicMetadata?.role as Role) || "STUDENT",
        },
      });
    } catch {
      return null;
    }
  }

  return user;
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function requireRole(...roles: Role[]) {
  const user = await requireAuth();
  if (!roles.includes(user.role as Role)) {
    throw new Error("Forbidden");
  }
  return user;
}
