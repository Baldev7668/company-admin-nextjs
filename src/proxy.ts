import { NextRequest, NextResponse } from "next/server";

// Proxy har matched request se pehle execute hoga.
export function proxy(request: NextRequest) {
  // Browser ki request se session cookie check karo.
  const sessionCookie = request.cookies.get(
    "company_admin_session"
  );

  // Cookie nahi hai to user ko login page par bhejo.
  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);

    // User kis page par jaana chahta tha, woh preserve karo.
    loginUrl.searchParams.set(
      "from",
      request.nextUrl.pathname
    );

    return NextResponse.redirect(loginUrl);
  }

  // Cookie present hai to request ko aage jaane do.
  return NextResponse.next();
}

// Sirf dashboard routes par Proxy execute hoga.
export const config = {
  matcher: ["/dashboard/:path*"],
};
