
"use client";

import { useState } from "react";

const questions = [
  {
    question: "What is an insurance premium?",
    answer:
      "An insurance premium is the amount you pay to maintain your insurance coverage. Depending on the policy, you may pay monthly, quarterly, or annually.",
  },
  {
    question: "What is an insurance deductible?",
    answer:
      "A deductible is the amount you are responsible for paying toward a covered claim before the insurer pays its share, subject to your policy conditions.",
  },
  {
    question: "Does a higher deductible mean a lower premium?",
    answer:
      "It can. Some policies offer lower premiums in exchange for a higher deductible. However, you should make sure you can afford that deductible if you need to make a claim.",
  },
  {
    question: "Can insurance premiums increase?",
    answer:
      "Yes. Premiums may change at renewal due to factors such as claims, changes in risk, repair or healthcare costs, and adjustments made by the insurer.",
  },
  {
    question: "How do I choose the right insurance policy?",
    answer:
      "Compare coverage limits, exclusions, deductibles, premiums, and policy conditions. The cheapest policy is not necessarily the one that provides the protection you need.",
  },
  {
    question: "Does insurance cover every type of damage?",
    answer:
      "No. Insurance coverage depends on the policy. Some events may be excluded, limited, or subject to specific conditions.",
  },
];

export default function InsuranceFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="insurance-faq" className="mt-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
        Common Questions
      </p>

      <h2 className="mt-3 text-3xl font-bold text-white">
        Frequently Asked Questions About Insurance
      </h2>

      <div className="mt-10 space-y-3">
        {questions.map((item, index) => (
          <div
            key={item.question}
            className="rounded-2xl border border-white/10 bg-[#111c2e] p-5"
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(activeIndex === index ? null : index)
              }
              className="flex w-full items-center justify-between gap-4 text-left"
              aria-expanded={activeIndex === index}
            >
              <span className="font-semibold text-white">
                {item.question}
              </span>

              <span className="shrink-0 text-xl text-cyan-400">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {activeIndex === index && (
              <p className="mt-4 border-t border-white/10 pt-4 leading-7 text-gray-400">
                {item.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
