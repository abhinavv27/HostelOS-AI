import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { prisma } from "./lib/db";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)",
  "/api/public(.*)",
  "/api(.*)",
]);

const isStudentRoute = createRouteMatcher(["/student(.*)"]);
const isWardenRoute = createRouteMatcher(["/warden(.*)"]);
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isSecurityRoute = createRouteMatcher(["/security(.*)"]);
const isGuestRoute = createRouteMatcher(["/guest(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return;

  const { userId } = await auth();

  if (!userId) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  // Fetch the role from the database to ensure it's always up to date and
  // does not rely on Clerk Session Token Customization.
  const dbUser = await prisma.user.findUnique({
    where: { clerkId: userId },
    select: { role: true },
  });
  const role = dbUser?.role || "STUDENT";

  const roleRoutes: [ReturnType<typeof createRouteMatcher>, string][] = [
    [isStudentRoute, "STUDENT"],
    [isWardenRoute, "WARDEN"],
    [isAdminRoute, "ADMIN"],
    [isSecurityRoute, "SECURITY"],
    [isGuestRoute, "GUEST"],
  ];

  if (role === "ADMIN") return;

  for (const [matcher, allowedRole] of roleRoutes) {
    if (matcher(req) && role !== allowedRole) {
      const redirectMap: Record<string, string> = {
        STUDENT: "/student",
        WARDEN: "/warden",
        ADMIN: "/admin",
        SECURITY: "/security",
        GUEST: "/guest",
      };
      return NextResponse.redirect(new URL(redirectMap[role] || "/", req.url));
    }
  }

  if (!isStudentRoute(req) && !isWardenRoute(req) && !isAdminRoute(req) && !isSecurityRoute(req) && !isGuestRoute(req)) {
    const redirectMap: Record<string, string> = {
      STUDENT: "/student",
      WARDEN: "/warden",
      ADMIN: "/admin",
      SECURITY: "/security",
      GUEST: "/guest",
    };
    return NextResponse.redirect(new URL(redirectMap[role] || "/student", req.url));
  }
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public).*)",
  ],
};
