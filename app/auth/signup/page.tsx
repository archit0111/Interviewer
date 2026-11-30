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
            <main className="min-h-screen bg-blue-50 flex items-center p-4">
                <section className="p-5 w-full lg:max-w-[60%] lg:ml-[20%]  flex-col space-y-5">
                    <div className="flex-col w-full place-items-center gap-1 mb-8">
                        <img src="/oratoai-logo.png" alt="oratoai logo" className="h-9 w-9" />
                        <div>
                            <p className="text-lg font-bold leading-none text-blue-950">
                                orato<span className="text-orange-500">ai</span>
                            </p>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-2xl text-blue-950 font-bold sm:text-4xl">Signup</h1>
                        <p className="mt-1 text-slate-600">Welcome at OratoAI! Enter your details to continue.</p>
                    </div>
                    <form onSubmit={(e) => handelSubmit(e)} className="space-y-5">

                        {error !== "" && (
                            <p role="alert" className="rounded-xl bg-red-200 px-4 py-3 text-sm font-medium text-red-600">
                                {error}
                            </p>
                        )}

                        <div>
                            <label htmlFor="name" className="text-sm font-semibold text-blue-950">Name</label>
                            <input id="name" type="text" autoComplete="name" placeholder="Enter your name"
                                value={name} onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-blue-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                        </div>
                        <div>
                            <label htmlFor="email" className="text-sm font-semibold text-blue-950">Email</label>
                            <input id="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com"
                                value={email} onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-blue-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                        </div>
                        <div className="relative">
                            <label htmlFor="password" className="text-sm font-semibold text-blue-950">Password</label>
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

                            <p className="flex justify-center items-center p-2 mt-2 text-slate-500 text-sm gap-1">
                                <span>Already have an account?</span>
                                <Link href="/auth/login"
                                    className="text-sm text-blue-700 hover:text-blue-900 hover:underline">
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