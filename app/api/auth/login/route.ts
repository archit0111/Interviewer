import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/model/user";
import { createSessionToken, SESSION_COOKIE_NAME, verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
    try {
        await connectDB();
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json(
                { error: "Email, and password are required." },
                { status: 400 }
            );
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail }).select("+password");
        if (!user) {
            return NextResponse.json(
                { error: "Invalid email or passsword." },
                { status: 401 }
            );
        }

        if (!user.password) {
            return NextResponse.json(
                {
                    error:
                        "This account was created with Google. Please sign in with Continue with Google.",
                },
                { status: 400 }
            );
        }

        const isValid = await verifyPassword(password, user.password);
        if (!isValid) {
            return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
        }

        const token = await createSessionToken({
            userId: String(user._id),
            name: user.name,
            email: user.email
        });

        const res = NextResponse.json(
            { user: { id: String(user._id), name: user.name, email: user.email } },
            { status: 200 }
        );

        res.cookies.set(SESSION_COOKIE_NAME, token, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: '/',
            maxAge: 60 * 60 * 24 * 7
        });

        return res

    } catch (e) {
        console.error("Login API 500 error:", e);
        return NextResponse.json({ error: "Error occered while login!" }, { status: 500 });
    }
}