"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-14 border-t border-blue-100 bg-white">
      <div className="mx-auto flex max-w-8xl flex-col items-center justify-between gap-4 px-4 pt-4 mb-2 text-sm text-slate-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <img src="/oratoai-logo.png" alt="oratoai logo" className="h-9 w-9" />
          <div>
            <p className="text-lg font-bold leading-none text-blue-950">
              orato<span className="text-orange-500">ai</span>
            </p>
            <p className="mt-1 text-xs">Speak it. Score it. Own it.</p>
          </div>
        </div>

        <p className="flex items-center">Made in 🇮🇳 with ❤️ </p>
      </div>
      <div className="mx-auto flex max-w-8xl justify-center items-center px-2 pb-8 text-sm text-slate-500 sm:px-6">
        <p className="flex items-center">All copyrights reserved © 2026 oratoai</p>
      </div>
    </footer>
  );
}