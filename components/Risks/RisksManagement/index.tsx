
"use client";

import { useState } from "react";

const strategies = [
  {
    title: "Build an Emergency Fund",
    description: "Set money aside for unexpected expenses or income changes.",
    details:
      "Start with a manageable savings target and contribute regularly. Over time, you can work toward keeping enough accessible savings to cover several months of essential expenses.",
    icon: "💰",
  },
  {
    title: "Create a Realistic Budget",
    description: "Understand how much money comes in and goes out each month.",
    details:
      "Track income, essential expenses, debt repayments, and savings. A budget can help you identify spending patterns and avoid taking on commitments you cannot afford.",
    icon: "📋",
  },
  {
    title: "Borrow Responsibly",
    description: "Compare loan costs and make sure repayments fit your budget.",
    details:
      "Check the interest rate, fees, repayment period, and total amount payable. Consider whether you could still afford repayments if your income decreased or costs increased.",
    icon: "🏦",
  },
  {
    title: "Consider Appropriate Insurance",
    description: "Understand which unexpected losses could be covered by insurance.",
    details:
      "Review the coverage, exclusions, deductibles, and limits of a policy. Choose protection based on your circumstances and the financial losses you could not comfortably absorb.",
    icon: "🛡️",
  },
  {
    title: "Diversify Investments",
    description: "Avoid relying on a single investment or asset.",
    details:
      "Spreading investments across different assets or sectors can reduce the impact of one investment performing poorly. Diversification does not eliminate risk or guarantee a profit.",
    icon: "📊",
  },
  {
    title: "Review Your Finances Regularly",
    description: "Check whether your financial plans still match your situation.",
    details:
      "Review your budget, savings, loans, insurance, and investments when your income, expenses, family circumstances, or financial goals change.",
    icon: "🔍",
  },
];

export default function RisksManagement() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="risk-management" className="mt-20 scroll-mt-24">
      <p className="font-semibold text-cyan-400">Practical strategies</p>

      <h2 className="mt-2 text-3xl font-bold text-white">
        How to Manage Financial Risks
      </h2>

      <p className="mt-4 max-w-3xl leading-7 text-gray-400">
        You cannot prevent every financial setback, but planning ahead can
        make unexpected situations easier to manage. Here are some useful
        strategies to consider.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {strategies.map((strategy, index) => (
          <article
            key={strategy.title}
            className="rounded-2xl border border-white/10 bg-[#111c2e] p-6"
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl">{strategy.icon}</span>
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {strategy.title}
                </h3>
                <p className="mt-2 leading-7 text-gray-400">
                  {strategy.description}
                </p>
              </div>
            </div>

            {activeIndex === index && (
              <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-7 text-gray-300">
                {strategy.details}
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
