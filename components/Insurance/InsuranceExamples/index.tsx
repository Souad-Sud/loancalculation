
"use client";

import { useState } from "react";

export default function InsuranceExamples() {
  const [showExtra, setShowExtra] = useState(false);

  return (
    <section id="insurance-examples" className="mt-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
        Financial Examples
      </p>

      <h2 className="mt-3 text-3xl font-bold text-white">
        How Insurance Costs Are Calculated
      </h2>

      <p className="mt-4 max-w-2xl text-gray-400">
        These simple examples demonstrate how premiums, deductibles,
        and insurance payments can affect your budget.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">

        {/* Example 1 */}
        <div className="rounded-2xl border border-white/10 bg-[#111c2e] p-6">
          <h3 className="text-lg font-semibold text-white">
            1. Annual Insurance Premium
          </h3>

          <p className="mt-3 text-gray-400">
            Imagine your monthly insurance premium is $120.
          </p>

          <p className="mt-6 text-3xl font-bold text-cyan-400">
            $1,440 / year
          </p>

          <p className="mt-3 text-sm text-gray-500">
            $120 × 12 months = $1,440
          </p>
        </div>

        {/* Example 2 */}
        <div className="rounded-2xl border border-white/10 bg-[#111c2e] p-6">
          <h3 className="text-lg font-semibold text-white">
            2. Insurance Deductible
          </h3>

          <p className="mt-3 text-gray-400">
            A covered repair costs $2,000, and your deductible is $500.
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Repair cost</span>
              <span className="text-white">$2,000</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Your deductible</span>
              <span className="text-white">$500</span>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="text-sm text-gray-400">Insurer pays</p>
              <p className="mt-1 text-3xl font-bold text-cyan-400">
                $1,500
              </p>
            </div>
          </div>
        </div>

        {/* Example 3 */}
        <div className="rounded-2xl border border-white/10 bg-[#111c2e] p-6">
          <h3 className="text-lg font-semibold text-white">
            3. Five-Year Insurance Cost
          </h3>

          <p className="mt-3 text-gray-400">
            If your monthly premium is $100, here's the cost over five years.
          </p>

          <p className="mt-6 text-3xl font-bold text-cyan-400">
            $6,000
          </p>

          <p className="mt-3 text-sm text-gray-500">
            $100 × 12 × 5 = $6,000
          </p>
        </div>

        {/* Extra Example */}
        {showExtra && (
          <div className="rounded-2xl border border-white/10 bg-[#111c2e] p-6">
            <h3 className="text-lg font-semibold text-white">
              4. Comparing Two Premiums
            </h3>

            <p className="mt-3 text-gray-400">
              Policy A costs $100 per month, while Policy B costs $120.
            </p>

            <p className="mt-6 text-3xl font-bold text-cyan-400">
              $240 / year
            </p>

            <p className="mt-3 text-sm text-gray-500">
              ($120 − $100) × 12 = $240
            </p>

            <p className="mt-3 text-xs text-gray-500">
              Compare coverage and exclusions too, not just price.
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setShowExtra(!showExtra)}
        className="mt-8 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
        aria-expanded={showExtra}
      >
        {showExtra ? "Show fewer examples ↑" : "Show more examples ↓"}
      </button>

      <p className="mt-5 text-xs leading-6 text-gray-500">
        All amounts are illustrative. Actual insurance payments depend
        on policy terms, covered losses, exclusions, limits, and other
        applicable conditions.
      </p>
    </section>
  );
}
