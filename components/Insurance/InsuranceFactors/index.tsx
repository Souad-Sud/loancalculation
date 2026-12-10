
"use client";

import { useState } from "react";

const factors = [
  {
    title: "Location",
    description:
      "Insurance prices can vary depending on local risks, such as weather events, traffic conditions, theft rates, and repair costs.",
  },
  {
    title: "Coverage Amount",
    description:
      "Policies with higher coverage limits may cost more because the insurer may have greater financial responsibility.",
  },
  {
    title: "Deductible",
    description:
      "Choosing a higher deductible may reduce your premium, but it means you may pay more yourself when making a covered claim.",
  },
  {
    title: "Claims History",
    description:
      "Previous claims may influence premiums depending on the insurance type, provider, and local regulations.",
  },
  {
    title: "Insured Property",
    description:
      "The value, age, condition, and characteristics of a vehicle or home can affect the cost of insuring it.",
  },
  {
    title: "Insurance Provider",
    description:
      "Different insurers use different pricing methods, policy conditions, and risk assessments.",
  },
];

export default function InsuranceFactors() {
  const [showAll, setShowAll] = useState(false);

  const visibleFactors = showAll ? factors : factors.slice(0, 3);

  return (
    <section id="insurance-factors" className="mt-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
        Pricing Factors
      </p>

      <h2 className="mt-3 text-3xl font-bold text-white">
        What Affects Your Insurance Premium?
      </h2>

      <p className="mt-4 max-w-2xl text-gray-400">
        Insurance companies consider different factors when calculating
        premiums. Understanding these factors can help you make better
        coverage decisions.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {visibleFactors.map((factor, index) => (
          <article
            key={factor.title}
            className="rounded-2xl border border-white/10 bg-[#111c2e] p-6"
          >
            <span className="text-sm font-semibold text-cyan-400">
              0{index + 1}
            </span>

            <h3 className="mt-3 text-lg font-semibold text-white">
              {factor.title}
            </h3>

            <p className="mt-3 leading-7 text-gray-400">
              {factor.description}
            </p>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setShowAll(!showAll)}
        className="mt-8 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
        aria-expanded={showAll}
      >
        {showAll ? "Show less ↑" : "Show all factors ↓"}
      </button>
    </section>
  );
}
