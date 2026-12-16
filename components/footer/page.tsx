import Link from "next/link";

const LINKS = [
  { title: "Practice", items: [["Start an interview", "/interviewroom"], ["Dashboard", "/dashboard"], ["My profile", "/profile"]] },
  { title: "Company", items: [["About us", "/about"], ["Contact", "/contact"]] },
  { title: "Legal", items: [["Privacy", "/privacy"], ["Terms", "/terms"]] },
];

// heights of the little sound bars (the same idea as our logo). The middle one is amber.
const BARS = [14, 26, 40, 22, 12];

export default function Footer() {
  return (
    <footer className="mt-14 bg-blue-950 text-blue-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">

          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="oratoai home">
              <img src="/oratoai-logo.png" alt="" className="h-10 w-10 rounded-full bg-white p-0.5" />
              <span className="text-2xl font-bold text-white">
                orato<span className="text-orange-500">ai</span>
              </span>
            </Link>

            <p className="mt-5 text-3xl font-bold leading-snug sm:text-4xl">
              <span className="text-white">Speak it.</span> <span className="text-blue-300">Score it.</span>{" "}
              <span className="text-amber-400">Own it.</span>
            </p>
            <p className="mt-3 max-w-sm text-blue-200">
              Practice real interview questions out loud and get honest feedback before the day that counts.
            </p>

            {/* sound bars that gently pulse, like a voice being heard */}
            <div aria-hidden className="mt-6 flex h-10 items-center gap-1.5">
              {BARS.map((height, i) => (
                <span key={i} style={{ height, animationDelay: `${i * 150}ms` }}
                  className={`w-1.5 animate-pulse rounded-full motion-reduce:animate-none ${i === 2 ? "bg-amber-400" : "bg-blue-400/60"}`} />
              ))}
            </div>
          </div>

          {/* Links */}
          {LINKS.map(({ title, items }) => (
            <nav key={title} aria-label={title}>
              <p className="text-sm font-semibold text-white">{title}</p>
              <ul className="mt-4 space-y-3 text-blue-200">
                {items.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="rounded transition hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-blue-300 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} oratoai. All rights reserved.</p>
          <p>Made in 🇮🇳 with ❤️</p>
        </div>
      </div>
    </footer>
  );
}