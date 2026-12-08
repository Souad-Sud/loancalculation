"use client";

import CalculatorShell from "@/components/CalculatorShell";
import { useState } from "react";

const initialBanks = [
  { name: "Swedbank", rate: 3.5 },
  { name: "SEB", rate: 3.6 },
  { name: "Nordea", rate: 3.7 },
  { name: "Handelsbanken", rate: 3.4 },
];

export default function BankComparisonPage() {
  const [banks, setBanks] = useState(initialBanks);
  const [loan, setLoan] = useState(2700000);

  const updateRate = (index: number, rate: number) => {
    setBanks((previous) =>
      previous.map((bank, i) => (i === index ? { ...bank, rate } : bank)),
    );
  };

  return (
    <CalculatorShell
      title="Bank Comparison"
      description="Enter mortgage offers to compare the banks."
    >
      <label>bank comparison amount (SEK)</label>
      <input
        type="number"
        value={loan}
        onChange={(e) => setLoan(Number(e.target.value))}
        className="w-full mt-2 mb-8 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />

      <div className="space-y-4">
        {banks.map((bank, index) => {
          const monthlyInterest = (loan * bank.rate) / 100 / 12;

          return (
            <div
              key={bank.name}
              className="border border-white/10 rounded-xl p-5"
            >
              <h3 className="font-semibold">{bank.name}</h3>

              <label className="block text-sm text-neutral-400 mt-4">
                Your offered interest rate (%)
              </label>

              <input
                type="number"
                step="0.01"
                value={bank.rate}
                onChange={(e) => updateRate(index, Number(e.target.value))}
                className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-3"
              />

              <p className="text-sm text-neutral-400 mt-4">
                Estimated monthly interest
              </p>

              <p className="text-xl font-bold text-purple-400 mt-1">
                {Math.round(monthlyInterest).toLocaleString("sv-SE")} kr
              </p>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-neutral-500 mt-6">
        Example starting rates only. Replace them with actual offers from each
        bank. This comparison excludes fees and tax effects.
      </p>
    </CalculatorShell>
  );
}
