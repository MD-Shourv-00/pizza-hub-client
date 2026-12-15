import { NextRequest, NextResponse } from "next/server";
import { getSessionServer } from "./lib/currentUserSession/getSessionServer";
import { getVendorSubscription } from "./lib/apiAction/vendor";

export async function proxy(request: NextRequest) {
    const { user } = await getSessionServer();

    const pathname = request.nextUrl.pathname;

    if (pathname === "/menu") {
        return NextResponse.next();
    }

    // Not logged in
    if (!user) {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }

    //get latest isblocked field of loged in user
    let isBlocked = Boolean(user.isBlocked);

    if (user.id) {
        try {
            const freshUser = await getVendorSubscription(user.id);
            isBlocked = Boolean(freshUser?.isBlocked ?? isBlocked);
        } catch (err) {
            // never let a status lookup break routing; fall back to the session value
            console.error("[proxy] failed to refresh user status:", err);
        }
    }

    // Blocked user
    if (isBlocked) {
        return NextResponse.redirect(
            new URL("/block-user", request.url)
        );
    }

    // Prevent blocked users from accessing protected pages
    return NextResponse.next();
}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/menu/:path*",
        "/success/:path*",
        "/dashboard/undefined"
    ],
};