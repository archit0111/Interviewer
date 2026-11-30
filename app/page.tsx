import Navbar from "../components/navbar/page";
import Link from "next/link";
import Footer from "@/components/footer/page";

const STEPS = [
  { title: "Pick skills and time", text: "Choose up to 4 skills and a session from 5 or more minutes." },
  { title: "Answer out loud", text: "Questions appear one at a time, just like a real interviewer. You simply speak." },
  { title: "Get scored", text: "See your skill score, English level, confidence and tone for every answer." },
];


export default function LandingPage() {

  return (
    <>
      <Navbar />
      {/* <div className="flex items-center gap-2 text-sm font-semibold">
              <Link href="/login" className="rounded-xl px-4 py-2 text-slate-700 hover:bg-white/60 hover:text-blue-800">Log in</Link>
              <Link href="/signup" className="rounded-xl bg-blue-700 px-4 py-2 text-white hover:bg-blue-800">Sign up</Link>
            </div> */}
      <main className="min-h-screen p-4 bg-blue-50">
        <section className="w-full h-auto flex items-center justify-center mt-10">
          <div className="p-4">
            <div>
              <div className="place-self-center">
                <img src="/oratoai-logo.png" alt="oratoai-logo"
                  className="w-24 h-24 lg:w-28 lg:h-28" />
              </div>
              <div className="mb-1 place-self-center">
                <p className="text-2xl font-bold lg:3xl text-blue-950">orato<span className="text-orange-500">ai</span></p>
              </div>
              <div className="place-self-center mt-[-6] text-slate-400 text-sm font-semibold">
                Speak it. Score it. Own it.
              </div>
            </div>
          </div>
        </section>
        <section className="m-5">
          <div className="bg-blue-100 p-4 rounded-2xl">
            <h1 className="text-2xl font-bold leading-tight tracking-tight text-blue-950 lg:text-5xl">
              Your real interview should be your
              <span className="text-blue-700"> second</span> attempt.
            </h1>
            <p className="lg:mt-5 mt-2 max-w-4xl text-sm lg:text-lg text-slate-600">
              Practice with real interview questions, answer out loud, and find out how your skills, your English and your confidence actually sound.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 font-semibold text-blue-950">
              <Link href="/auth/signup" className="hover:bg-blue-800 px-7 py-3 hover:border-2 border-2 border-blue-950 hover:border-blue-950 text-white hover:ring-3 hover:ring-blue-400/85 transition rounded-2xl bg-blue-800/85">Signup</Link>
              <Link href="/auth/login" className="px-5 py-3 bg-white/55 rounded-2xl border-2 border-slate-400 hover:bg-white/85 hover:ring-3 transition hover:ring-slate-300">Log in</Link>
            </div>
          </div>
          <p className="mt-4 pl-2 text-sm text-slate-500">Sessions from 5 to 30 minutes · Diffrent skills · Feedback on every answer</p>
        </section>
        <section className="m-5 mt-10">
          <h2 className="text-2xl ms:text-3xl font-bold text-blue-950">Three steps. Minutes of your choice. Real feedback.</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-blue-950">{s.title}</h3>
                <p className="mt-1 text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="m-5 justify-center items-center flex mt-10">
          <Link href={'/dashboard'} className="p-3 bg-amber-400 rounded-2xl px-7 border-2 transition border-amber-500 hover:ring-2 hover:ring-amber-300 hover:bg-amber-500/85">
            <span className="font-semibold text-black/95">Appear for Interview</span>
          </Link>
        </section>

      </main>
      <Footer />
    </>
  );
}
