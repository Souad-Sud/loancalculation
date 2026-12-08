
"use client";

import CalculatorShell from "@/components/CalculatorShell";
import { useState } from "react";

export default function AmortizationPage() {
  const [loan, setLoan] = useState(2700000);
  const [rate, setRate] = useState(2);

  const monthly = loan * rate / 100 / 12;

  return (
    <CalculatorShell
      title="Amortization"
      description="Estimate monthly principal repayment."
    >
      <label>Mortgage amount (SEK)</label>
      <input
        type="number"
        value={loan}
        onChange={(e) => setLoan(Number(e.target.value))}
        className="w-full mt-2 mb-6 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />

      <label>Annual repayment rate (%)</label>
      <input
        type="number"
        value={rate}
        onChange={(e) => setRate(Number(e.target.value))}
        className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />

      <div className="mt-8 bg-purple-500/10 rounded-xl p-5">
        <p className="text-purple-300 text-sm">Monthly amortization</p>
        <h2 className="text-3xl font-bold mt-2">
          {Math.round(monthly).toLocaleString("sv-SE")} kr
        </h2>
      </div>
    </CalculatorShell>
  );
}
