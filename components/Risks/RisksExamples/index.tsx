
"use client";

import { useState } from "react";

const examples = [
  {
    title: "Unexpected Car Repair",
    situation:
      "You have an unexpected car repair costing $1,200, but only $300 in accessible savings.",
    impact:
      "You have a $900 shortfall. You may need to reduce other spending or consider how to cover the cost without taking on unaffordable debt.",
    lesson:
      "Building an emergency fund can help you handle unexpected expenses.",
  },
  {
    title: "Loss of Monthly Income",
    situation:
      "Your monthly take-home income falls from $3,000 to $2,400.",
    impact:
      "You have $600 less available each month for housing, bills, food, debt repayments, and savings.",
    lesson:
      "A realistic budget and emergency savings can help you prepare for changes in income.",
  },
  {
    title: "Higher Loan Interest Rate",
    situation:
      "Your variable-rate loan becomes more expensive after an interest rate increase.",
    impact:
      "Your monthly repayment may rise, leaving less money for other household expenses.",
    lesson:
      "Before choosing a variable-rate loan, consider whether you could afford higher repayments.",
  },
  {
    title: "Rising Household Costs",
    situation:
      "Your monthly grocery and energy costs increase by $150.",
    impact:
      "That means an additional $1,800 in expenses over 12 months if the increase continues.",
    lesson:
      "Review your budget regularly and allow room for changing living costs.",
  },
];

export default function RisksExamples() {
  const [showAll, setShowAll] = useState(false);

  const visibleExamples = showAll ? examples : examples.slice(0, 2);

  return (
    <section className="mt-20">
      <p className="font-semibold text-cyan-400">Real-life scenarios</p>

      <h2 className="mt-2 text-3xl font-bold text-white">
        Financial Risk Examples
      </h2>

      <p className="mt-4 max-w-3xl leading-7 text-gray-400">
        These simplified examples show how unexpected events and changing
        costs can affect your financial situation.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {visibleExamples.map((example) => (
          <article
            key={example.title}
            className="rounded-2xl border border-white/10 bg-[#111c2e] p-6"
          >
            <h3 className="text-xl font-semibold text-white">
              {example.title}
            </h3>

            <div className="mt-5">
              <p className="text-sm font-semibold text-cyan-400">
                Situation
              </p>
              <p className="mt-2 leading-7 text-gray-400">
                {example.situation}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-sm font-semibold text-cyan-400">
                Potential impact
              </p>
              <p className="mt-2 leading-7 text-gray-400">
                {example.impact}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
              <p className="font-semibold text-white">What you can learn</p>
              <p className="mt-2 text-sm leading-7 text-gray-300">
                {example.lesson}
              </p>
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setShowAll(!showAll)}
        className="mt-7 rounded-xl border border-cyan-500/40 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
        aria-expanded={showAll}
      >
        {showAll ? "Show fewer examples ↑" : "Show more examples ↓"}
      </button>

      <p className="mt-5 text-xs leading-6 text-gray-500">
        These are illustrative examples, not financial forecasts or
        recommendations. Actual costs and outcomes will vary.
      </p>
    </section>
  );
}
