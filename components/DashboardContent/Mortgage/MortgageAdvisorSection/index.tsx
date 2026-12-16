"use client";

import { useState } from "react";
import MortgageAdvisor from "@/components/MortgageAdvisor";

type MortgageAdvisorSectionProps = {
  price: number;
  deposit: number;
  loan: number;
  interest: number;
  years: number;
  monthlyPayment: number;
  age: number;
  retirementAge: number;
  remainingBalance: number;
};

export default function MortgageAdvisorSection({
  price,
  deposit,
  loan,
  interest,
  years,
  monthlyPayment,
  age,
  retirementAge,
  remainingBalance,
}: MortgageAdvisorSectionProps) {
  const [showAI, setShowAI] = useState(false);

  if (price <= 0 || loan <= 0 || years <= 0) {
    return null;
  }

  return (
    <div className="mt-8 border border-purple-500/20 bg-purple-500/5 rounded-2xl p-5">
      <h2 className="text-xl font-bold text-purple-300">
        ✨ SmartLoan AI
      </h2>

      <p className="text-sm text-neutral-400 mt-2 mb-4">
        Get AI-powered insights about your mortgage and retirement planning.
      </p>

      <button
        type="button"
        onClick={() => setShowAI(!showAI)}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl p-4 transition"
      >
        {showAI ? "Close SmartLoan AI" : "✨ Analyze my mortgage"}
      </button>

      {showAI && (
        <div className="mt-6">
          <MortgageAdvisor
            propertyPrice={price}
            depositAmount={deposit}
            mortgageAmount={loan}
            annualInterestRate={interest}
            loanDurationYears={years}
            monthlyPayment={monthlyPayment}
            currentAge={age}
            retirementAge={retirementAge}
            remainingBalanceAtRetirement={remainingBalance}
          />
        </div>
      )}
    </div>
  );
}