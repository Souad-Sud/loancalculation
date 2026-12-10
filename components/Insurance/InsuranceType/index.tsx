
"use client";

import { useState } from "react";

const insuranceTypes = [
  {
    title: "Home Insurance",
    description: "Helps protect your home and belongings against covered risks.",
    details:
      "Depending on the policy, home insurance may cover damage from fire, storms, theft, and certain types of water damage. Check exclusions and coverage limits carefully.",
  },
  {
    title: "Car Insurance",
    description: "Provides financial protection against covered vehicle-related risks.",
    details:
      "Policies may include liability coverage, collision coverage, and protection against theft or other damage. Requirements and coverage options vary by country.",
  },
  {
    title: "Health Insurance",
    description: "Helps pay for eligible healthcare expenses.",
    details:
      "Depending on the plan, health insurance may cover doctor visits, hospital care, prescriptions, and specialist treatment. Check deductibles and out-of-pocket limits.",
  },
  {
    title: "Life Insurance",
    description: "Can provide financial support to beneficiaries after the insured person's death.",
    details:
      "Term life insurance provides coverage for a specified period, while permanent life insurance can provide longer-term coverage under its policy conditions.",
  },
];

export default function InsuranceTypes() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="insurance-types" className="mt-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
        Types of Coverage
      </p>

      <h2 className="mt-3 text-3xl font-bold text-white">
        Explore Different Types of Insurance
      </h2>

      <p className="mt-4 max-w-2xl text-gray-400">
        Different insurance policies protect against different financial
        risks. Here are some common types to understand.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {insuranceTypes.map((item, index) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#111c2e] p-6"
          >
            <span className="text-sm text-cyan-400">
              0{index + 1}
            </span>

            <h3 className="mt-3 text-xl font-semibold text-white">
              {item.title}
            </h3>

            <p className="mt-3 leading-7 text-gray-400">
              {item.description}
            </p>

            {expanded === index && (
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-gray-400">
                {item.details}
              </p>
            )}

            <button
              type="button"
              onClick={() =>
                setExpanded(expanded === index ? null : index)
              }
              className="mt-5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
              aria-expanded={expanded === index}
            >
              {expanded === index ? "Show less ↑" : "Show more ↓"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
