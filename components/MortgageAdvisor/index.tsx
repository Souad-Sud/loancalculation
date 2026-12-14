
"use client";

import { useState } from "react";

type MortgageAdvisorProps = {
  propertyPrice: number;
  depositAmount: number;
  mortgageAmount: number;
  annualInterestRate: number;
  loanDurationYears: number;
  monthlyPayment: number;
  currentAge: number;
  retirementAge: number;
  remainingBalanceAtRetirement: number;
};

export default function MortgageAdvisor({
  propertyPrice,
  depositAmount,
  mortgageAmount,
  annualInterestRate,
  loanDurationYears,
  monthlyPayment,
  currentAge,
  retirementAge,
  remainingBalanceAtRetirement,
}: MortgageAdvisorProps) {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeMortgage() {
    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      const response = await fetch("/api/mortgage-advisor", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          propertyPrice,
          depositAmount,
          mortgageAmount,
          annualInterestRate,
          loanDurationYears,
          monthlyPayment,
          currentAge,
          retirementAge,
          remainingBalanceAtRetirement,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.details || data.error || "Something went wrong."
        );
      }

      if (!data.analysis) {
        throw new Error("Gemini returned an empty analysis.");
      }

      setAnalysis(data.analysis);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to analyze mortgage."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-[#12101B] p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-purple-300">
          ✨ SmartLoan AI Mortgage Advisor
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Powered by Google Gemini. Get personalized insights about
          your mortgage and retirement planning.
        </p>
      </div>

      <button
        type="button"
        onClick={analyzeMortgage}
        disabled={loading}
        className="rounded-xl bg-purple-600 px-5 py-3 text-white hover:bg-purple-700 disabled:opacity-50"
      >
        {loading ? "Analyzing your mortgage..." : "✨ Analyze my mortgage"}
      </button>

      {error && (
        <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
          <p className="font-semibold">Analysis failed</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {analysis && (
        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-5">
          <h3 className="mb-3 text-lg font-bold text-purple-300">
            Your SmartLoan AI Analysis
          </h3>

          <div className="whitespace-pre-wrap leading-7 text-gray-200">
            {analysis}
          </div>

          <p className="mt-4 border-t border-white/10 pt-3 text-xs text-gray-500">
            Educational analysis only. This is not professional financial
            advice or a loan approval.
          </p>
        </div>
      )}
    </div>
  );
}
