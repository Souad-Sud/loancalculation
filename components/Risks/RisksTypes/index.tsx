
"use client";

import { useState } from "react";

const risks = [
  {
    title: "Debt Risk",
    description: "The risk of taking on more debt than you can comfortably repay.",
    details:
      "High monthly repayments, missed payments, and growing interest charges can make it harder to cover everyday expenses. Before borrowing, consider the total repayment amount and whether the monthly payment fits your budget.",
    icon: "💳",
  },
  {
    title: "Investment Risk",
    description: "The possibility of losing money when investing.",
    details:
      "Investments such as stocks and funds can rise or fall in value. Returns are not guaranteed, and the level of risk depends on the investment, your time horizon, and how diversified your portfolio is.",
    icon: "📉",
  },
  {
    title: "Income Risk",
    description: "The possibility of losing income or experiencing a reduction in earnings.",
    details:
      "Job loss, reduced working hours, illness, or changes in your business can affect your ability to pay bills and meet financial commitments.",
    icon: "💼",
  },
  {
    title: "Inflation Risk",
    description: "The risk that rising prices reduce the purchasing power of your money.",
    details:
      "When the cost of goods and services increases, the same amount of money buys less. Inflation can affect your savings, household budget, and long-term financial plans.",
    icon: "📈",
  },
  {
    title: "Interest Rate Risk",
    description: "The risk that changing interest rates affect borrowing or savings costs.",
    details:
      "If you have a variable-rate loan, higher interest rates may increase your repayments. Changes in rates can also affect savings returns and investment values.",
    icon: "🏦",
  },
  {
    title: "Unexpected Expense Risk",
    description: "The risk of facing costs you have not planned for.",
    details:
      "Car repairs, home maintenance, urgent travel, or other unexpected bills can put pressure on your finances, especially if you do not have emergency savings.",
    icon: "🔧",
  },
];

export default function RisksTypes() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="risk-types" className="mt-20 scroll-mt-24">
      <div className="mb-8">
        <p className="font-semibold text-cyan-400">Know the risks</p>
        <h2 className="mt-2 text-3xl font-bold text-white">
          Common Types of Financial Risks
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-gray-400">
          Financial risks can affect your income, savings, borrowing costs,
          and everyday spending. Understanding the main types is a useful
          first step toward managing them.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {risks.map((risk, index) => (
          <article
            key={risk.title}
            className="rounded-2xl border border-white/10 bg-[#111c2e] p-6 transition hover:border-cyan-500/40"
          >
            <div className="text-3xl">{risk.icon}</div>

            <h3 className="mt-4 text-xl font-semibold text-white">
              {risk.title}
            </h3>

            <p className="mt-3 leading-7 text-gray-400">
              {risk.description}
            </p>

            {activeIndex === index && (
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-gray-300">
                {risk.details}
              </p>
            )}

            <button
              type="button"
              onClick={() =>
                setActiveIndex(activeIndex === index ? null : index)
              }
              className="mt-5 font-semibold text-cyan-400 hover:text-cyan-300"
              aria-expanded={activeIndex === index}
            >
              {activeIndex === index ? "Show less ↑" : "Show more ↓"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
