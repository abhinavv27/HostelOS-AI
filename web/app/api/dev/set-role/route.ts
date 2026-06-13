import { NextResponse } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to the application first." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role")?.toUpperCase();

    const validRoles = ["STUDENT", "WARDEN", "ADMIN", "SECURITY", "GUEST"];
    if (!role || !validRoles.includes(role)) {
      return NextResponse.json(
        { error: `Invalid role. Must be one of: ${validRoles.join(", ")}` },
        { status: 400 }
      );
    }

    const client = await clerkClient();

    // 1. Update Clerk user public metadata
    await client.users.updateUser(userId, {
      publicMetadata: { role },
    });

    // 2. Sync database role
    await prisma.user.upsert({
      where: { clerkId: userId },
      update: { role: role as any },
      create: {
        clerkId: userId,
        email: "", // Will be updated by Clerk webhook / getCurrentUser on sign-in
        name: "User",
        role: role as any,
      },
    });

    return NextResponse.json({
      success: true,
      message: `Successfully updated your role to ${role} in both Clerk and the local database.`,
      instructions: "CRITICAL: You MUST sign out of the application and sign back in to refresh your Clerk session token. Otherwise, the old role will still be active.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "An error occurred while setting the role." },
      { status: 500 }
    );
  }
}
