"use client"
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react"

export default function Login() {

    const [error, setError] = useState("");
    const [name, setName] = useState("")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handelSubmit = async (e: any) => {
        e.preventDefault();
        const cleanEmail = email.trim().toLowerCase();
        if (name.trim().length < 2) return setError("Please enter your name.");
        if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) return setError("Please enter a valid email address.");
        if (password.length < 6) return setError("Your password needs atleast 6 characters.");
        if (password.length > 72) return setError("Your password can be at most 72 characters.");

        setLoading(true);
        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: name.trim(), email: cleanEmail, password })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? "Could not create your account. Please try again.");
            router.push("/dashboard");
            router.refresh();
        } catch (e) {
            setError(e instanceof TypeError
                ? "Could not reach the server. Check your internet and try again."
                : (e as Error).message
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <main className="min-h-screen bg-blue-50 dark:bg-black flex items-center p-4">
                <section className="p-5 w-full lg:max-w-[60%] lg:ml-[20%]  flex-col space-y-5">
                    <div className="flex-col w-full place-items-center gap-1 mb-8">
                        <img src="/oratoai-logo.png" alt="oratoai logo" className="h-9 w-9" />
                        <div>
                            <p className="text-lg font-bold leading-none dark:text-slate-200 text-blue-950">
                                orato<span className="text-orange-500">ai</span>
                            </p>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-2xl text-blue-950 font-bold dark:text-slate-200 sm:text-4xl">Signup</h1>
                        <p className="mt-1 dark:text-slate-400 text-slate-600">Welcome at OratoAI! Enter your details to continue.</p>
                    </div>
                    <div className="relative my-8">
                        <a href={'/api/auth/google'}
                        className="text-blue-950/85 flex items-center gap-1 justify-center w-full mt-8 font-bold bg-white px-4 py-3 rounded-2xl border-2 border-gray-500 hover:shadow-lg transition hover:shadow-gray-500 focus:ring-2 focus:ring-gray-400">
                        <span>
                            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    fill="#4285F4"
                                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                                />
                                <path
                                    fill="#EA4335"
                                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                                />
                            </svg>
                        </span>
                        <span>Continue with Google</span>
                    </a>
                    <span className="absolute px-2 font-semibold text-sm bg-green-300/90 border -top-3 right-10 border-green-900 rounded-2xl text-green-900">Recommended</span>
                    </div>
                    <form onSubmit={(e) => handelSubmit(e)} className="space-y-5">

                        {error !== "" && (
                            <p role="alert" className="rounded-xl bg-red-200 px-4 py-3 text-sm font-medium text-red-600">
                                {error}
                            </p>
                        )}

                        <div>
                            <label htmlFor="name" className="dark:text-slate-200 text-sm font-semibold text-blue-950">Name</label>
                            <input id="name" type="text" autoComplete="name" placeholder="Enter your name"
                                value={name} onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-blue-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                        </div>
                        <div>
                            <label htmlFor="email" className="dark:text-slate-200 text-sm font-semibold text-blue-950">Email</label>
                            <input id="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com"
                                value={email} onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-blue-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                        </div>
                        <div className="relative">
                            <label htmlFor="password" className="dark:text-slate-200 text-sm font-semibold text-blue-950">Password</label>
                            <input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your password"
                                value={password} onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-blue-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                            <button type="button" onClick={() => setShowPassword((v) => !v)}
                                className="absolute inset-y-0 right-0 flex items-center rounded-r-xl px-4 pt-6 text-slate-500 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <div className="px-2">
                            <button type="submit"
                                disabled={loading}
                                className="text-blue-950/85 w-full mt-8 font-bold bg-green-300 px-4 py-3 rounded-2xl border-2 border-green-500 hover:shadow-lg transition hover:shadow-green-500 focus:ring-2 focus:ring-green-400">
                                {loading ?
                                    <div className="font-bold text-blue-950 flex justify-center items-center gap-1">
                                        <div className="rounded-full border-4 border-blue-950 border-t-transparent animate-spin w-6 h-6"></div>
                                        <p>Please wait...</p>
                                    </div>
                                    : "Signup"}
                            </button>

                            <p className="flex justify-center items-center p-2 mt-2 dark:text-slate-200 text-slate-500 text-sm gap-1">
                                <span>Already have an account?</span>
                                <Link href="/auth/login"
                                    className="text-sm text-blue-700 dark:hover:text-slate-400 hover:text-blue-900 hover:underline">
                                    Login
                                </Link>
                            </p>
                        </div>
                    </form>
                </section>
            </main>
        </>
    )
}