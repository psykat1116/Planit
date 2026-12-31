import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Used only to redirect signed-in users. Access checks live in each page, API
// route and server action.
const publicPaths = ["/", "/api/webhook"];

export default clerkMiddleware(async (auth, req) => {
  const { userId, orgId } = await auth();

  if (userId && publicPaths.includes(req.nextUrl.pathname)) {
    let path = "/select-org";
    if (orgId) {
      path = `/organization/${orgId}`;
    }

    const orgSelection = new URL(path, req.url);
    return NextResponse.redirect(orgSelection);
  } else if (userId && !orgId && req.nextUrl.pathname !== "/select-org") {
    const orgSelection = new URL("/select-org", req.url);
    return NextResponse.redirect(orgSelection);
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
