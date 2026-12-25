import Navbar from "../components/navbar/page";
import Link from "next/link";
import Footer from "@/components/footer/page";

const STEPS = [
  { title: "Pick skills and time", text: "Choose up to 4 skills and a session from 5 or more minutes." },
  { title: "Answer out loud", text: "Questions appear one at a time, just like a real interviewer. You simply speak." },
  { title: "Get scored", text: "See your skill score, English level, confidence and tone for every answer." },
];
const MEASURES = [
  { title: "Skill score", text: "How well your answer shows what you know." },
  { title: "English level", text: "How clear and natural your spoken English sounds." },
  { title: "Confidence", text: "How steady and sure you come across." },
  { title: "Tone", text: "How your answer lands with the person listening." },
];


export default function LandingPage() {

  return (
    <>
      <Navbar />
      <main className="min-h-screen lg:px-20 p-4 transition-colors duration-300 dark:bg-black  bg-[#F6F7FB]">
        <section className="w-full h-auto flex items-center justify-center mt-10">
          <div className="p-4">
            <div>
              <div className="place-self-center">
                <img src="/oratoai-logo.png" alt="oratoai-logo"
                  className="w-24 h-24 lg:w-28 lg:h-28" />
              </div>
              <div className="mb-1 place-self-center">
                <p className="text-2xl font-bold lg:3xl dark:text-blue-100 text-blue-950">orato<span className="text-orange-500">ai</span></p>
              </div>
              <div className="place-self-center mt-[-6] text-slate-400 text-sm font-semibold">
                Speak it. Score it. Own it.
              </div>
            </div>
          </div>
        </section>
        <section className="m-5 mb-15">
          <div className="bg-blue-100 dark:bg-slate-800/85 p-6 hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-lg dark:hover:shadow-white/35 transition duration-200 rounded-2xl">
            <h1 className="text-2xl dark:text-slate-200 font-bold leading-tight tracking-tight text-blue-950 lg:text-5xl">
              Your real interview should be your
              <span className="text-blue-700 dark:text-orange-500"> second</span> attempt.
            </h1>
            <p className="lg:mt-5 mt-2 max-w-4xl dark:text-slate-400 text-sm lg:text-lg text-slate-600">
              Practice with real interview questions, answer out loud, and find out how your skills, your English and your confidence actually sound.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 font-semibold text-blue-950">
              <Link href="/auth/signup" className="hover:scale-105 duration-300 hover:bg-blue-800 px-7 py-3 hover:border-2 border-2 border-blue-950 hover:border-blue-950 text-white hover:ring-3 hover:ring-blue-400/85 transition rounded-2xl bg-blue-800/85">Signup</Link>
              <Link href="/auth/login" className="hover:scale-102 duration-300 px-5 py-3 bg-white/55 rounded-2xl border-2 border-slate-400 hover:bg-white/85 hover:ring-3 transition hover:ring-slate-300">Log in</Link>
            </div>
          </div>
          <p className="mt-4 pl-2 text-sm text-slate-500 dark:text-slate-500">Sessions from 5 to 30 minutes · Diffrent skills · Feedback on every answer</p>
        </section>
        <section className="m-5 mt-10">
          <h2 className="text-2xl ms:text-3xl dark:text-slate-200 font-bold text-blue-950">Three steps. Minutes of your choice. Real feedback.</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl dark:bg-slate-800/85 hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-white/35 transition duration-200 bg-white p-6 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold dark:text-slate-200 text-blue-950">{s.title}</h3>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="m-5 mt-20">
          <div className="rounded-2xl dark:bg-slate-800/85 bg-white p-6 lg:p-10 shadow-sm">
            <h2 className="text-2xl lg:text-3xl dark:text-slate-200 font-bold text-blue-950">
              What we listen for
            </h2>
            <p className="mt-2 max-w-2xl dark:text-slate-400 text-slate-600">
              A good interview answer is more than correct facts. We look at four things in every answer you give.
            </p>
            <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {MEASURES.map((m) => (
                <div key={m.title} className="border-l-4 border-orange-400 pl-4">
                  <dt className="font-semibold dark:text-slate-200 text-blue-950">{m.title}</dt>
                  <dd className="mt-1 dark:text-slate-400 text-slate-600">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="m-5 justify-center items-center flex mt-10">
          <Link href={'/dashboard'} className="p-3 hover:-translate-y-0.5 hover:shadow-lg duration-200 bg-amber-400 rounded-2xl px-7 border-2 transition border-amber-500 hover:ring-2 hover:ring-amber-300 hover:bg-amber-500/85">
            <span className="font-semibold text-black/95">Appear for Interview</span>
          </Link>
        </section>

      </main>
      <Footer />
    </>
  );
}
