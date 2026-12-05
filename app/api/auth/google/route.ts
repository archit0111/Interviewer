import { connection, NextResponse } from "next/server";
import crypto from "crypto";

export async function GET() {
    await connection();
    const clientId = process.env.GOOGLE_CLIENT_ID;

    if (!clientId) {
        throw new Error("Missing GOOGLE_CLIENT_ID environment variable");
    }
    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/google/callback`;
    const state = crypto.randomBytes(16).toString("hex");
    const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: "code",
        scope: "openid email profile",
        state,
        prompt: "select_account",
    });

    console.log("Redirecting to Google OAuth URL:", `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);

    const res = NextResponse.redirect(
        `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
    );

    res.cookies.set("oauth_state", state, {
        httpOnly: true,                              
        sameSite: "lax",                              
        secure: process.env.NODE_ENV === "production",
        path: "/",                                    
        maxAge: 60 * 10,                              
    });

    return res;
}