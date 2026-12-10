
"use client";

import { useState } from "react";

const tips = [
  {
    title: "Know Your Monthly Expenses",
    description:
      "Keep track of essential bills, subscriptions, loan payments, and everyday spending.",
  },
  {
    title: "Avoid Borrowing More Than You Need",
    description:
      "Only borrow what you need and can reasonably afford to repay.",
  },
  {
    title: "Keep Some Savings Accessible",
    description:
      "Try to build an emergency fund that you can use when unexpected costs arise.",
  },
  {
    title: "Understand Loan Conditions",
    description:
      "Read the interest rate, fees, repayment schedule, and conditions before signing a loan agreement.",
  },
  {
    title: "Do Not Rely on Guaranteed Returns",
    description:
      "Be cautious of investments promising unusually high or guaranteed returns. All investments involve some level of risk.",
  },
  {
    title: "Protect Your Financial Information",
    description:
      "Use secure passwords, be careful with suspicious messages, and never share banking details with unverified sources.",
  },
];

export default function RisksTips() {
  const [showAll, setShowAll] = useState(false);

  const visibleTips = showAll ? tips : tips.slice(0, 3);

  return (
    <section className="mt-20">
      <p className="font-semibold text-cyan-400">Build good habits</p>

      <h2 className="mt-2 text-3xl font-bold text-white">
        Practical Tips for Reducing Financial Risks
      </h2>

      <p className="mt-4 max-w-3xl leading-7 text-gray-400">
        Small financial habits can help you become better prepared for
        unexpected situations and make more informed decisions.
      </p>

      <div className="mt-8 space-y-4">
        {visibleTips.map((tip, index) => (
          <div
            key={tip.title}
            className="flex gap-4 rounded-2xl border border-white/10 bg-[#111c2e] p-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 font-bold text-cyan-400">
              {index + 1}
            </div>

            <div>
              <h3 className="font-semibold text-white">{tip.title}</h3>
              <p className="mt-2 leading-7 text-gray-400">
                {tip.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setShowAll(!showAll)}
        className="mt-7 rounded-xl border border-cyan-500/40 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
        aria-expanded={showAll}
      >
        {showAll ? "Show fewer tips ↑" : "Show all tips ↓"}
      </button>
    </section>
  );
}
