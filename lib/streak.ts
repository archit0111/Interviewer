export interface StreakResult {
  currentStreak: number;
  longestStreak: number;
}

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

export function calculateStreak(
  dayKeys: string[],
  now: Date = new Date(),
  timeZone = "Asia/Kolkata"
): StreakResult {
  const uniqueDays = Array.from(new Set(dayKeys)).sort(); // oldest -> newest
  if (uniqueDays.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  let longestStreak = 1;
  let run = 1;

  for (let i = 1; i < uniqueDays.length; i++) {
    if (uniqueDays[i - 1] === getPrevDay(uniqueDays[i])) {
      run += 1;
      if (run > longestStreak) longestStreak = run;
    } else {
      run = 1;
    }
  }

  const today = toDayKey(now, timeZone);
  const yesterday = getPrevDay(today);
  const daySet = new Set(uniqueDays);

  let anchorDay: string | null = null;
  if (daySet.has(today)) {
    anchorDay = today;
  } else if (daySet.has(yesterday)) {
    anchorDay = yesterday;
  }

  let currentStreak = 0;
  if (anchorDay) {
    currentStreak = 1;
    let cursor = anchorDay;
    while (daySet.has(getPrevDay(cursor))) {
      cursor = getPrevDay(cursor);
      currentStreak += 1;
    }
  }

  return { currentStreak, longestStreak };
}