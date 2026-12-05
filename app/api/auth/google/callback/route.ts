import { NextRequest, NextResponse } from 'next/server';
import connectDB from "@/lib/db";
import User from "@/model/user";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;

    try {
        const { searchParams } = new URL(req.url);
        const code = searchParams.get("code");
        const state = searchParams.get("state");

        const savedState = req.cookies.get("oauth_state")?.value;

        if (!code || !state || !savedState || state !== savedState) {
            const res = NextResponse.redirect(`${appUrl}/auth/login?error=oauth_state`);
            res.cookies.delete("oauth_state");
            return res;
        }

        const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                code,
                client_id: process.env.GOOGLE_CLIENT_ID!,
                client_secret: process.env.GOOGLE_CLIENT_SECRET!,
                redirect_uri: `${appUrl}/api/auth/google/callback`,
                grant_type: "authorization_code",
            }),
        });

        const tokenData = await tokenRes.json();
        if (!tokenRes.ok || !tokenData.access_token) {
            const res = NextResponse.redirect(`${appUrl}/auth/login?error=oauth_token`);
            res.cookies.delete("oauth_state");
            return res;
        }

        const profileRes = await fetch(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            {
                headers: { Authorization: `Bearer ${tokenData.access_token}` },
            }
        );
        const profile = await profileRes.json();

        if (!profile.email || !profile.email_verified) {
            const res = NextResponse.redirect(`${appUrl}/auth/login?error=unverified_email`);
            res.cookies.delete("oauth_state");
            return res;
        }

        await connectDB();
        const email = profile.email.toLowerCase().trim();
        let user = await User.findOne({ email });

        if (!user) {
            user = await User.create({
                name: profile.name || email.split("@")[0],
                email,
                authProvider: "google",
                avatarUrl: profile.picture,
            });
        } else if (!user.avatarUrl && profile.picture) {
            user.avatarUrl = profile.picture;
            await user.save();
        }

        const sessionToken = await createSessionToken({
            userId: String(user._id),
            name: user.name,
            email: user.email,
        });

        const res = NextResponse.redirect(`${appUrl}/dashboard`);
        res.cookies.delete("oauth_state");
        res.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return res;
    } catch (error) {
        console.error("Google OAuth callback error:", error);
        return NextResponse.redirect(`${appUrl}/auth/login?error=oauth_failed`);
    }
}