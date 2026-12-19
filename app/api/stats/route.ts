import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import User from "@/model/user";
import Interview from "@/model/interview";
import mongoose from "mongoose";


export async function POST() {

    const sessionUser = await getCurrentUser();
    if (!sessionUser) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const cleanEmail = String(sessionUser.email || "").trim().toLowerCase();

    try {
        await connectDB();

        const interviewStats = await Interview.aggregate([
            {
                $match: { userId: new mongoose.Types.ObjectId(sessionUser.userId) }
            },
            {
                $group: {
                    _id: null,
                    totalInterviews: { $sum: 1 },
                    avgOverallScore: { $avg: "$overallScore" },
                    avgEnglishScore: { $avg: "$englishScore" },
                    avgConfidence: { $avg: "$confidencePercentage" },
                }
            },
            {
                $project: {
                    _id: 0,
                    totalInterviews: 1,
                    avgOverallScore: { $round: ["$avgOverallScore", 1] },
                    avgEnglishScore: { $round: ["$avgEnglishScore", 1] },
                    avgConfidence: { $round: ["$avgConfidence", 1] },
                }
            },
        ]);

        const stats = interviewStats[0] ?? {
            totalInterviews: 0,
            avgOverallScore: 0,
            avgEnglishScore: 0,
            avgConfidence: 0,
        };


        const updatedUser = await User.findOneAndUpdate(
            { email: cleanEmail },
            {
                $set: {
                    "stats.sessionsCompleted": stats.totalInterviews,
                    "stats.averageScore": stats.avgOverallScore,
                    "stats.avgEnglishScore": stats.avgEnglishScore,
                    "stats.avgConfidence": stats.avgConfidence
                },
            },
            { returnDocument: "after", projection: { stats: 1 } }
        );

        if (!updatedUser) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, user: updatedUser }, { status: 200 })

    } catch (e) {
        console.error("GET /api/stats error:", e);
        return NextResponse.json({ error: "Failed to fetch stats of user from the database." }, { status: 500 });
    }
}
