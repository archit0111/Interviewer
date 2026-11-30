import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken, SESSION_COOKIE_NAME } from "./lib/auth";

const PROTECTED_ROUTES = ["/dashboard", "/interviewroom", "/profile"];
const AUTH_ROUTES = ["/auth/login", "/auth/signup"];

export async function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;

    if (
        pathname.startsWith("/api/auth/login") ||
        pathname.startsWith("/api/auth/signup") ||
        pathname.startsWith("/api/auth/logout")
    ) {
        return NextResponse.next();
    }


    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = token ? await verifySessionToken(token) : null;

    const isProtected = PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
    const isAuthPage = AUTH_ROUTES.some((route) => pathname.startsWith(route));

    if (isProtected && !session) {
        return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    if (isAuthPage && session) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();

}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/interviewroom/:path*",
        "/auth/login",
        "/auth/signup",
        "/profile",
        "/api"
    ],
};