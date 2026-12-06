import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/model/user";
import { getCurrentUser } from "@/lib/session";

export async function GET() {

    const sessionUser = await getCurrentUser();
    if (!sessionUser) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const cleanEmail = String(sessionUser.email || "").trim().toLowerCase();

    try {
        await connectDB();
        const dbuser = await User.findOne({ email: cleanEmail });
        if (!dbuser) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        return NextResponse.json({ user: dbuser }, { status: 200 });
    } catch (e) {
        return NextResponse.json({ error: "Internal server error." }, { status: 500 });
    }
}