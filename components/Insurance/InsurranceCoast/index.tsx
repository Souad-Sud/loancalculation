
"use client";

import { useState } from "react";

const costs = [
  {
    title: "Insurance Premium",
    short: "The amount you pay to keep your insurance policy active.",
    example: "For example, a $100 monthly premium costs $1,200 over 12 months.",
    formula: "$100 × 12 = $1,200 per year",
  },
  {
    title: "Insurance Deductible",
    short: "The amount you pay toward a covered claim before the insurer pays its share.",
    example: "If a covered repair costs $2,000 and your deductible is $500, the insurer pays $1,500.",
    formula: "$2,000 − $500 = $1,500",
  },
  {
    title: "Coverage Limit",
    short: "The maximum amount an insurer will pay for a covered claim.",
    example: "If your covered loss is $15,000 and your applicable coverage limit is $10,000, the maximum insurer payment is $10,000.",
    formula: "Maximum payment = $10,000",
  },
];

export default function InsuranceCosts() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="insurance-costs" className="mt-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
        Insurance Basics
      </p>

      <h2 className="mt-3 text-3xl font-bold text-white">
        Understanding Insurance Costs
      </h2>

      <p className="mt-4 max-w-2xl text-gray-400">
        Before choosing a policy, understand the costs and financial
        responsibilities involved.
      </p>

      <div className="mt-10 space-y-4">
        {costs.map((item, index) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#111c2e] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-sm text-cyan-400">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-400">{item.short}</p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setExpanded(expanded === index ? null : index)
                }
                className="text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                aria-expanded={expanded === index}
              >
                {expanded === index ? "Show less ↑" : "Learn more ↓"}
              </button>
            </div>

            {expanded === index && (
              <div className="mt-5 rounded-xl bg-[#0b1120] p-5">
                <p className="text-sm leading-7 text-gray-300">
                  {item.example}
                </p>
                <p className="mt-3 font-semibold text-cyan-400">
                  {item.formula}
                </p>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
