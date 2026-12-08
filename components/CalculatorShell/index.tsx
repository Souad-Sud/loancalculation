
"use client";

import Link from "next/link";

type Props = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function CalculatorShell({
  title,
  description,
  children,
}: Props) {
  return (
    <main className="min-h-screen bg-[#08070D] text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="text-purple-400 text-sm">
          ← Back to dashboard
        </Link>

        <h1 className="text-3xl font-bold mt-8">{title}</h1>
        <p className="text-neutral-400 mt-2">{description}</p>

        <div className="bg-[#12101B] border border-white/10 rounded-2xl p-6 mt-8">
          {children}
        </div>
      </div>
    </main>
  );
}
