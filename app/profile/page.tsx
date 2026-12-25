"use client"
import Link from "next/link";
import Navbar from "@/components/navbar/page";
import Footer from "@/components/footer/page";
import { useEffect, useState } from "react";
import { IUser } from "@/types/user";
import { useRouter } from "next/navigation";


export default function ProfilePage() {

    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<IUser>();
    const [error, setError] = useState("");
    const router = useRouter();

    useEffect(() => {
        setLoading(true);
        const fetchUser = async () => {
            const res = await fetch("/api/profile");
            const data = await res.json();
            if (!res.ok) {
                setError(data.error);
                setLoading(false);
                console.error("Error occered in fetching user data:", res.status, data.error);
                return
            }
            setUser(data.user);
            setLoading(false);
        }
        fetchUser();
    }, [])

    const info = [
        ["Full name", user?.name],
        ["Email", user?.email],
        ["Member since", user?.createdAt ? new Date(user?.createdAt).toLocaleDateString("en-In", { month: "long", year: "numeric" }) : "N/A"],
        ["Sign-in method", user?.authProvider === "google" ? "Google" : "Email and password"],
    ];

    const signOut = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch("/api/auth/logout", { method: "POST" });
            if (!res.ok) throw new Error();
            router.replace("/");
            router.refresh();
        } catch {
            setError("Could not sign out. Please try again.");
            setLoading(false);
        }
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen transition-colors duration-300 dark:bg-black bg-blue-100/25">
                <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
                    {error ? <section className={`rounded-2xl bg-red-100/75 p-6 text-red-500 font-semibold shadow-lg justify-center flex items-center gap-5`}>
                        {error}
                    </section> : null}

                    <section className={`rounded-2xl transition-colors duration-300 dark:bg-slate-800/80 bg-white/75 p-6 shadow-lg flex items-center gap-5`}>
                        <div className="flex h-20 w-20 shrink-0 items-center overflow-hidden justify-center rounded-full bg-blue-950 dark:bg-slate-200/50 text-2xl font-bold text-white">
                            {!user?.avatarUrl ? <p>{user?.name[0]}</p> : <img src={user?.avatarUrl} alt="profile_pic" />}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-blue-950 dark:text-slate-100 sm:text-3xl">{user?.name}</h1>
                            <p className="text-slate-600 text-sm sm:text-md dark:text-slate-200">{user?.email}</p>
                        </div>
                    </section>

                    <section className="rounded-2xl transition-colors duration-300 dark:bg-slate-800/80 bg-white/75 p-6 shadow-lg">
                        <h2 className="text-xl font-semibold text-blue-950 dark:text-slate-200">Personal information</h2>
                        <dl className="mt-4 divide-y dark:divide-slate-200 divide-blue-100">
                            {info.map(([label, value]) => (
                                <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between px-2">
                                    <dt className="text-sm dark:text-slate-400 text-slate-500">{label}</dt>
                                    <dd className="font-medium text-blue-950 dark:text-slate-200 sm:text-right">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className="rounded-2xl transition-colors duration-300 dark:bg-slate-800/80 bg-white/75 p-6 shadow-lg">
                        <h2 className="text-xl dark:text-slate-200 font-semibold text-blue-950">Your practice</h2>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <div className="rounded-xl dark:bg-slate-400 bg-blue-50 p-4">
                                <p className="text-sm text-slate-500 dark:text-slate-200">Sessions completed</p>
                                <p className="mt-1 text-3xl font-bold text-blue-950">{user?.stats?.sessionsCompleted}</p>
                            </div>
                            <div className="rounded-xl dark:bg-slate-400 bg-blue-50 p-4">
                                <p className="text-sm text-slate-500 dark:text-slate-200">Current streak</p>
                                <p className="mt-1 text-3xl font-bold text-blue-950">{user?.stats.currentStreak} <span className="text-base font-medium dark:text-slate-200 text-slate-500">{user?.stats.currentStreak === 1 ? "day" : "days"}</span></p>
                            </div>
                        </div>
                        <p className="mt-4 text-slate-600 dark:text-slate-400">
                            {user?.stats.sessionsCompleted === 0 ? "No sessions yet. Your first answer is the hardest. Let's begin." : "Every round makes the real interview feel more familiar."}
                        </p>
                        <Link href="/interviewroom" className="mt-4 items-center flex place-self-center rounded-xl bg-amber-400 px-6 py-3 font-semibold text-blue-950 transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
                            Start practicing
                        </Link>
                    </section>

                    <section className={`rounded-2xl bg-white/75 dark:bg-slate-800/80 p-6 shadow-lg flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`}>
                        <div>
                            <h2 className="text-lg font-semibold dark:text-slate-200 text-blue-950">Account</h2>
                            <p className="text-slate-600 dark:text-slate-400">Signed in as {user?.email}</p>
                        </div>
                        <button type="button" onClick={signOut} disabled={loading}
                            className="rounded-xl border cursor-pointer border-red-300 bg-red-200/55 px-8 py-3 font-semibold text-blue-950 transition hover:bg-red-200 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 disabled:cursor-not-allowed disabled:opacity-60">
                            {loading ? "Signing out…" : "Sign out"}
                        </button>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}