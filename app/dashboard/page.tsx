"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Footer from "@/components/footer/page";
import Navbar from "@/components/navbar/page";
import { IUser } from "@/types/user";
import { useRouter } from "next/navigation";
import { Check, Upload } from "lucide-react";


export default function Dashboard() {
  const [greeting, setGreeting] = useState("Hi");
  const [user, setUser] = useState<IUser>();
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) return setStatus("File must be under 5 MB!");
    setFile(f);
    setStatus("");
  }

  const upload = async () => {
    if (!file) return;
    setStatus("Uploading...");
    const body = new FormData();
    body.append("resume", file);
    const res = await fetch("/api/resume", { method: "POST", body });
    const data = await res.json();
    setStatus(res.ok ? "Uploaded" : "data.error")
  }


  useEffect(() => {
    const fetchUserData = async () => {
      const res = await fetch("/api/dashboard");
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        router.replace("/auth/login");
        console.error("Error occered in fetching user data:", res.status, data.error);
        return
      }
      setUser(data.user);
      const updateStats = await fetch('/api/stats', { method: "POST" });
      const statsData = await updateStats.json();
      if (!updateStats.ok) {
        console.error("Error occered in updating stats of user!", statsData.error);
        return
      }
    }
    fetchUserData();
  }, []);

  //for greetings

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setGreeting("Good Morning");
    } else if (hour >= 12 && hour < 17) {
      setGreeting("Good Afternoon");
    } else if (hour >= 17 && hour < 21) {
      setGreeting("Good Evening");
    } else {
      setGreeting("Good Evening");
    }
  }, []);


  return (
    <>
      <Navbar profilePic={user?.avatarUrl} />
      <main className="min-h-screen transition-colors duration-300 dark:bg-black bg-[#F6F7F]">
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">

          <section className="w-full h-auto flex items-center justify-center mt-5">
            <div className="p-4">
              <div>
                <div className="place-self-center">
                  <img src="/oratoai-logo.png" alt="oratoai-logo"
                    className="w-24 h-24 lg:w-28 lg:h-28" />
                </div>
                <div className="mb-1 place-self-center">
                  <p className="text-2xl font-bold lg:3xl dark:text-slate-200 text-blue-950">orato<span className="text-orange-500">ai</span></p>
                </div>
                <div className="place-self-center mt-[-6] text-slate-400 text-sm font-semibold">
                  Speak it. Score it. Own it.
                </div>
              </div>
            </div>
          </section>

          <div className="flex justify-center items-center mb-10">
            <Link href={'/interviewroom'} className="p-3 hover:-translate-y-0.5 hover:shadow-lg transition duration-200 bg-amber-400 rounded-2xl px-4 hover:bg-green-500/85 focus:bg-green-500">
              <span className="font-semibold text-black/95">Appear for Interview</span>
            </Link>
          </div>

          <section className="rounded-3xl hover:-translate-y-0.5 hover:shadow-lg transition duration-300  dark:bg-slate-800/85 bg-blue-100 p-6 sm:p-8">
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex dark:text-slate-200  text-blue-950 items-center gap-2 rounded-full dark:bg-white/55 bg-white/45 px-3 py-1 text-sm">
                  <span aria-hidden>🔥</span> {user?.stats.currentStreak}-day streak. {user?.stats.currentStreak === 0 ? "Lets make it from now!" : "Keep it going today"}
                </span>
                <h1 className="dark:text-slate-200 mt-4 text-3xl font-semibold tracking-tight sm:text-4xl text-blue-950">
                  {greeting}, {user?.name}. Confidence is a skill. Practice it.
                </h1>
                <p className="mt-3 dark:text-slate-400 text-slate-500">
                  Knowing the answer is half the job. Saying it well is the other half.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={'/dashboard'} className="p-3 hover:-translate-y-0.5 hover:shadow-lg transition duration-200 bg-white/60  hover:bg-white/85 hover:ring-2 hover:ring-slate-300 border border-slate-400/85  rounded-2xl px-4">
                    <span className="font-semibold text-black/95">Review last session</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Your stats">
            <div className="rounded-2xl hover:-translate-y-0.5 hover:shadow-lg transition duration-200 border dark:border-slate-200/45 border-[#E3E6F5]  dark:bg-slate-800/85 bg-blue-100 p-5 shadow-sm ">
              <p className={"text-sm dark:text-slate-200 text-blue-950"}>Longest Streak</p>
              <p className="mt-2 text-3xl dark:text-slate-200 font-semibold tracking-tight text-blue-950">{user?.stats.longestStreak ?? 0}</p>
            </div>
            <div className="rounded-2xl hover:-translate-y-0.5 hover:shadow-lg transition duration-200 border dark:border-slate-200/45 border-[#E3E6F5]  dark:bg-slate-800/85 bg-blue-100 p-5 shadow-sm ">
              <p className={"text-sm dark:text-slate-200 text-blue-950"}>Session Completed</p>
              <p className="mt-2 text-3xl  dark:text-slate-200 font-semibold tracking-tight text-blue-950">{user?.stats.sessionsCompleted ?? 0}</p>
            </div>
            <div className="rounded-2xl hover:-translate-y-0.5 hover:shadow-lg transition duration-200 border dark:border-slate-200/45 border-[#E3E6F5]  dark:bg-slate-800/85 bg-blue-100 p-5 shadow-sm">
              <p className={"text-sm dark:text-slate-200 text-blue-950"}>Average Score</p>
              <p className="mt-2 text-3xl dark:text-slate-200 font-semibold tracking-tight text-blue-950">{user?.stats.averageScore ?? 0} <span className="text-base font-medium text-slate-500">/5</span></p>
            </div>
            <div className="rounded-2xl hover:-translate-y-0.5 hover:shadow-lg transition duration-200 border dark:border-slate-200/45 border-[#E3E6F5]  dark:bg-slate-800/85 bg-blue-100 p-5 shadow-sm">
              <p className={"text-sm dark:text-slate-200 text-blue-950"}>English Score</p>
              <p className="mt-2 text-3xl dark:text-slate-200 font-semibold tracking-tight text-blue-950">{user?.stats.avgEnglishScore ?? 0}</p>
            </div>
          </section>

          <div className="mt-10">
            <h1 className="text-2xl">Try with your resume</h1>
          </div>
          <section className="mt-4 py-6 dark:bg-slate-800/80 bg-blue-100 p-4 rounded-2xl">
            <div>
              <input type="file"
                accept=".pdf,.docx"
                className="border border-dashed py-8 dark:border-slate-700 dark:border-2 border-slate-400 p-4 cursor-pointer hover:shadow dark:hover:shadow-slate-200/50 bg-white/55 rounded-xl block justify-self-center text-center"
                onChange={onPick} />
              {file
                ?
                <button onClick={upload}
                  className={`${file ? "" : ""} bg-green-300 mt-4 gap-0.5 items-center justify-self-center flex p-1 px-2 hover:green-400 dark:hover:shadow-green-100 dark:text-slate-600 dark:hover:bg-green-400 transition cursor-pointer hover:shadow border border-green-700 rounded-2xl`}
                  disabled={!file}>
                  {status === "" ? <span className="flex items-center gap-0.5">
                    <Upload size={18} />Upload resume
                  </span> : status === "Uploaded" ? <span className="items-center flex gap-0.5"><Check />Uploaded</span> : status}
                </button>
                : null}
            </div>
          </section>

          <section className={`${file?"":"hidden"} p-4 flex justify-center items-center`}>
            <button className="rounded-xl focus:scale-95 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg duration-300 bg-amber-400 px-8 py-3 font-semibold text-[#14173F] transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] disabled:cursor-not-allowed disabled:opacity-50">Start Interview</button>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
