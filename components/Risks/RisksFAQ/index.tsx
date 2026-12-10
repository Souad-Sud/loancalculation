
"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What are financial risks?",
    answer:
      "Financial risks are situations or events that could negatively affect your financial position. Examples include losing income, taking on unaffordable debt, investment losses, rising prices, or unexpected expenses.",
  },
  {
    question: "What are the most common types of financial risks?",
    answer:
      "Common types include debt risk, investment risk, income risk, inflation risk, interest rate risk, and unexpected expense risk.",
  },
  {
    question: "How can I reduce financial risks?",
    answer:
      "You can take steps such as creating a budget, building emergency savings, borrowing responsibly, reviewing insurance coverage, and understanding the risks before investing.",
  },
  {
    question: "Why is an emergency fund important?",
    answer:
      "An emergency fund provides accessible savings for unexpected expenses or temporary income loss. It may help you avoid relying on expensive borrowing when something goes wrong.",
  },
  {
    question: "Can financial risks be completely avoided?",
    answer:
      "No. Financial risks cannot be eliminated entirely. However, understanding potential problems and preparing for them can help reduce their impact.",
  },
  {
    question: "How often should I review my financial situation?",
    answer:
      "Review your budget and financial commitments regularly, such as every month. Also review your plans when your income, expenses, debts, or personal circumstances change.",
  },
];

export default function RisksFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="mt-20">
      <p className="font-semibold text-cyan-400">Common questions</p>

      <h2 className="mt-2 text-3xl font-bold text-white">
        Frequently Asked Questions About Financial Risks
      </h2>

      <p className="mt-4 max-w-3xl leading-7 text-gray-400">
        Find answers to common questions about understanding and managing
        financial risks.
      </p>

      <div className="mt-8 space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#111c2e]"
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(activeIndex === index ? null : index)
              }
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
              aria-expanded={activeIndex === index}
            >
              <span className="font-semibold text-white">
                {faq.question}
              </span>

              <span className="shrink-0 text-xl text-cyan-400">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {activeIndex === index && (
              <div className="border-t border-white/10 px-5 py-4">
                <p className="leading-7 text-gray-400">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
