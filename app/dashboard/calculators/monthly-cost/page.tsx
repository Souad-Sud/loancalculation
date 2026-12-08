
"use client";

import CalculatorShell from "@/components/CalculatorShell";
import { useState } from "react";

export default function MonthlyCostPage() {
  const [interest, setInterest] = useState(6000);
  const [amortization, setAmortization] = useState(4500);
  const [fee, setFee] = useState(3500);
  const [running, setRunning] = useState(2000);

  const total = interest + amortization + fee + running;

  return (
    <CalculatorShell
      title="Monthly Cost"
      description="Estimate your total monthly housing expenses."
    >
      {[
        ["Interest", interest, setInterest],
        ["Amortization", amortization, setAmortization],
        ["Monthly association fee", fee, setFee],
        ["Running costs", running, setRunning],
      ].map(([label, value, setter]) => (
        <div key={label as string} className="mb-5">
          <label>{label as string} (SEK)</label>
          <input
            type="number"
            value={value as number}
            onChange={(e) => (setter as (v: number) => void)(Number(e.target.value))}
            className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
          />
        </div>
      ))}

      <div className="mt-8 bg-purple-500/10 rounded-xl p-5">
        <p className="text-purple-300 text-sm">Total monthly cost</p>
        <h2 className="text-3xl font-bold mt-2">
          {total.toLocaleString("sv-SE")} kr
        </h2>
      </div>
    </CalculatorShell>
  );
}
