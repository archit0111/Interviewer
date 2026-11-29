import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/model/user";
import { hashPassword, createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";

export async function POST(req: Request) {
    try {
        await connectDB();
        const { name, email, password } = await req.json();
        if (!name || !email || !password) {
            return NextResponse.json(
                { error: "Name, email, and password are required." },
                { status: 400 }
            );
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existing = await User.findOne({ email: normalizedEmail });
        if (existing) {
            return NextResponse.json(
                { error: "An account with this email already exists." },
                { status: 409 }
            );
        }
        const hashedPassword = await hashPassword(password);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
        });

        const token = await createSessionToken({
            userId:String(user._id),
            name:user.name,
            email:user.email
        });

        const res = NextResponse.json(
            {user:{id:String(user._id),name:user.name,email:user.email}},
            {status:201}
        );

        res.cookies.set(SESSION_COOKIE_NAME,token,{
            httpOnly:true,
            sameSite:"lax",
            secure:process.env.NODE_ENV === "production",
            path:'/',
            maxAge:60*60*24*7
        });

        return res

    }catch(e){
        return NextResponse.json({error:"Error occered while creating account!"},{status:500});
    }
}