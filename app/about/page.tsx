import Navbar from "@/components/navbar/page";
import Footer from "@/components/footer/page";
import Link from "next/link";

const BELIEFS = [
  {
    title: "Practice should feel real",
    text: "Interviews are spoken, so practice should be too. You hear the question, you answer out loud, and there is no typing or editing in between.",
  },
  {
    title: "Feedback should be specific",
    text: "\"Good job\" does not help you improve. Every answer is scored on its own, so you know exactly what to fix.",
  },
  {
    title: "Mistakes belong in practice",
    text: "The best place to stumble is here, where nothing is at stake. By the time the real interview comes, you have already been through it.",
  },
];

const MEASURES = [
  { title: "Skill score", text: "How well your answer shows what you know." },
  { title: "English level", text: "How clear and natural your spoken English sounds." },
  { title: "Confidence", text: "How steady and sure you come across." },
  { title: "Tone", text: "How your answer lands with the person listening." },
];

export const metadata = {
  title: "About | oratoai",
  description: "Why we built oratoai and how it helps you prepare for interviews.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen p-4 dark:bg-black bg-blue-50">
        <div className="max-w-7xl place-self-center">
          <section className="m-5 mt-10">
            <div className="bg-blue-100 transition-colors duration-300 dark:bg-slate-800/80 p-6 lg:p-10 rounded-2xl">
              <div className="flex items-center gap-3">
                <img
                  src="/oratoai-logo.png"
                  alt="oratoai-logo"
                  className="w-12 h-12 lg:w-16 lg:h-16"
                />
                <p className="text-2xl dark:text-slate-200 font-bold text-blue-950">
                  orato<span className="text-orange-500">ai</span>
                </p>
              </div>
              <h1 className="mt-6 dark:text-slate-200 text-2xl font-bold leading-tight tracking-tight text-blue-950 lg:text-5xl max-w-3xl">
                We built the practice round we wished we had.
              </h1>
              <p className="mt-3 dark:text-slate-400 lg:mt-5 max-w-3xl text-sm lg:text-lg text-slate-600">
                Most people prepare for interviews by reading answers in their head.
                Then the real interview starts, they have to speak, and it all comes out differently.
                oratoai lets you hear that difference before it counts.
              </p>
            </div>
          </section>

          <section className="m-5 mt-10">
            <h2 className="text-2xl dark:text-slate-200 lg:text-3xl font-bold text-blue-950">
              What we believe
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {BELIEFS.map((b) => (
                <div key={b.title} className="rounded-2xl bg-white transition-colors duration-300 dark:bg-slate-800/80 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold dark:text-slate-200 text-blue-950">{b.title}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">{b.text}</p>
                </div>
              ))}
            </div>
          </section>


          <section className="m-5 mt-10">
            <div className="rounded-2xl transition-colors duration-300 dark:bg-slate-800/80 bg-white p-6 lg:p-10 shadow-sm">
              <h2 className="text-2xl dark:text-slate-200 lg:text-3xl font-bold text-blue-950">
                What we listen for
              </h2>
              <p className="mt-2 dark:text-slate-400 max-w-2xl text-slate-600">
                A good interview answer is more than correct facts. We look at four things in every answer you give.
              </p>
              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {MEASURES.map((m) => (
                  <div key={m.title} className="border-l-4 border-orange-400 pl-4">
                    <dt className="font-semibold text-blue-950 dark:text-slate-200">{m.title}</dt>
                    <dd className="mt-1 text-slate-600 dark:text-slate-400">{m.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>


          <section className="m-5 mt-10 mb-10 flex flex-col items-center text-center">
            <h2 className="text-xl dark:text-slate-200 lg:text-2xl font-bold text-blue-950">
              Ready to hear how you sound?
            </h2>
            <p className="mt-2 dark:text-slate-400 text-slate-600">
              Your first session takes as little as 5 minutes.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/dashboard"
                className="p-3 bg-amber-400 rounded-2xl px-7 border-2 transition border-amber-500 hover:ring-2 hover:ring-amber-300 hover:bg-amber-500/85"
              >
                <span className="font-semibold text-black/95">Appear for Interview</span>
              </Link>
              <Link
                href="/dashboard"
                className="px-5 py-3 dark:bg-slate-200 bg-white/55 rounded-2xl border-2 border-slate-400 font-semibold text-blue-950 hover:bg-white/85 transition"
              >
                Back to home
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
