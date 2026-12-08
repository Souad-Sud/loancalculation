
"use client";

import CalculatorShell from "@/components/CalculatorShell";
import { useState } from "react";

export default function InterestRatePage() {
  const [loan, setLoan] = useState(2700000);
  const [rate, setRate] = useState(3.5);

  const monthly = loan * rate / 100 / 12;

  return (
    <CalculatorShell
      title="Interest Rate"
      description="Calculate your monthly mortgage interest."
    >
      <label>Mortgage amount (SEK)</label>
      <input
        type="number"
        value={loan}
        onChange={(e) => setLoan(Number(e.target.value))}
        className="w-full mt-2 mb-6 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />

      <label>Interest rate (%)</label>
      <input
        type="number"
        step="0.1"
        value={rate}
        onChange={(e) => setRate(Number(e.target.value))}
        className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />

      <div className="mt-8 bg-purple-500/10 rounded-xl p-5">
        <p className="text-purple-300 text-sm">Monthly interest before tax effects</p>
        <h2 className="text-3xl font-bold mt-2">
          {Math.round(monthly).toLocaleString("sv-SE")} kr
        </h2>
      </div>
    </CalculatorShell>
  );
}
