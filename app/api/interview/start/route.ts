import Question from "@/model/question";
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";

export async function POST(req: NextRequest) {

    function shuffleArray<T>(array: T[]): T[] {
        const shuffled = [...array]; // Create a copy so original arrays stay untouched
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    try {
        await connectDB();
        const body = await req.json();
        const { skills, duration } = body;
        if (!skills || !duration) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const minutes = Number(duration);

        let onlyHr = false;

        if (skills.length === 1 && skills[0] === "hr") {
            onlyHr = true;
        }

        const cleanSkills: string[] = Array.isArray(skills) ? [...new Set<string>(skills.map((s) => String(s).toLowerCase().trim()))] : [];

        if (cleanSkills.length === 0) {
            return NextResponse.json({ error: "Choose atleast one skill" }, { status: 400 });
        }

        if (!Number.isInteger(minutes) || minutes < 5 || minutes > 60) {
            return NextResponse.json({ error: "Duration must be an integer between 5 and 60 minutes" }, { status: 400 });
        }

        const result = await Question.aggregate([
            {
                $match: {
                    active: true,
                    $or: [
                        { skill: { $in: cleanSkills }, category: "technical" },
                        { category: "behavioral" }
                    ]
                }
            },
            { $addFields: { randomOrder: { $rand: {} } } },
            { $sort: { randomOrder: 1 } },
            {
                $facet: {
                    easy: [
                        { $match: { category: "technical", difficulty: "easy" } },
                        { $limit: minutes < 10 ? 3 : minutes < 30 ? 5 : 10 },
                    ],
                    medium: [
                        { $match: { category: "technical", difficulty: "medium" } },
                        { $limit: minutes < 10 ? 2 : minutes < 30 ? 5 : 9 },
                    ],
                    hard: [
                        { $match: { category: "technical", difficulty: "hard" } },
                        { $limit: minutes < 10 ? 2 : minutes < 30 ? 5 : 9 },
                    ],
                    behavioral: [
                        { $match: { category: "behavioral" } },
                        { $limit: onlyHr ? minutes : minutes < 10 ? 1 : minutes < 30 ? 4 : 5 },
                    ],
                },
            }
        ]);

        const { easy, medium, hard, behavioral } = result[0];

        const questionList = [...easy, ...shuffleArray([...medium, ...hard, ...behavioral])];

        return NextResponse.json({ questions: questionList, duration: minutes }, { status: 200 });

    } catch (e) {
        console.error("POST /api/interview/start error:", e);
        return NextResponse.json({ error: "Internal Sever Error" }, { status: 500 });
    }
}

