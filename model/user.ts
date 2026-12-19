import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, select: false },
  authProvider: { type: String, enum: ["local", "google"], default: "local" },
  avatarUrl: String,
  role: { type: String, enum: ["user", "admin"], default: "user" },
  lastPracticeDate: { type: String, default: null },
  stats: {
    sessionsCompleted: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    avgEnglishScore: { type: Number, default: 0 },
    avgConfidence: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 }
  }
}, { timestamps: true });

const User = mongoose.models.user || mongoose.model("user", userSchema);

export default User;