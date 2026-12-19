import mongoose from "mongoose";
import connectDB from "@/lib/db";
import User from "@/model/user";

export function toDayKey(date: Date, timeZone = "Asia/Kolkata"): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function getPrevDay(dayKey: string): string {
  const [y, m, d] = dayKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

export function computeNextStreak(params: {
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate?: string | null;
  now?: Date;
  timeZone?: string;
}) {
  const {
    currentStreak,
    longestStreak,
    lastPracticeDate,
    now = new Date(),
    timeZone = "Asia/Kolkata",
  } = params;

  const today = toDayKey(now, timeZone);
  const yesterday = getPrevDay(today);

  if (lastPracticeDate === today) {
    return {
      currentStreak,
      longestStreak: Math.max(longestStreak, currentStreak),
      lastPracticeDate: today,
    };
  }

  const nextCurrent =
    lastPracticeDate === yesterday ? currentStreak + 1 : 1;

  const nextLongest = Math.max(longestStreak, nextCurrent);

  return {
    currentStreak: nextCurrent,
    longestStreak: nextLongest,
    lastPracticeDate: today,
  };
}

export async function applyPracticeStreak(
  userId: string,
  options: { now?: Date; timeZone?: string } = {}
) {
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new Error("Invalid userId");
  }

  await connectDB();

  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }

  const next = computeNextStreak({
    currentStreak: user.stats?.currentStreak ?? 0,
    longestStreak: user.stats?.longestStreak ?? 0,
    lastPracticeDate: user.lastPracticeDate ?? null,
    now: options.now ?? new Date(),
    timeZone: options.timeZone ?? "Asia/Kolkata",
  });

  user.stats.currentStreak = next.currentStreak;
  user.stats.longestStreak = next.longestStreak;
  user.lastPracticeDate = next.lastPracticeDate;

  await user.save();

  return
}