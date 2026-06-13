import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)",
  "/api/public(.*)",
]);

const isStudentRoute = createRouteMatcher(["/student(.*)"]);
const isWardenRoute = createRouteMatcher(["/warden(.*)"]);
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isSecurityRoute = createRouteMatcher(["/security(.*)"]);
const isGuestRoute = createRouteMatcher(["/guest(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return;

  const { userId, sessionClaims } = await auth();

  if (!userId) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  const role = (sessionClaims?.publicMetadata as { role?: string })?.role || "STUDENT";
  const roleRoutes: [ReturnType<typeof createRouteMatcher>, string][] = [
    [isStudentRoute, "STUDENT"],
    [isWardenRoute, "WARDEN"],
    [isAdminRoute, "ADMIN"],
    [isSecurityRoute, "SECURITY"],
    [isGuestRoute, "GUEST"],
  ];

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
