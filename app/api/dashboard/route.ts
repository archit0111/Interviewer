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








// import {NextResponse} from "next/server";
// import connectDB from "@/lib/db";
// import Skill from "@/model/skill";

// export async function GET(){
//     try{
//         await connectDB();

//         const skills =await Skill.find({})
//         .sort({order:1,label:1}).lean();
//         return NextResponse.json(skills,{status:200});
//     }catch(e){
//         console.error("GET /api/skills error:", e);
//         return NextResponse.json({error:"Failed to fetch skills from the database."},{status:500});
//     }
// }
