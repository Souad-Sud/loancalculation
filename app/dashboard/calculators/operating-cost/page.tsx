
"use client";

import CalculatorShell from "@/components/CalculatorShell";
import { useState } from "react";

export default function OperatingCostPage() {
  const [electricity, setElectricity] = useState(1200);
  const [heating, setHeating] = useState(1500);
  const [water, setWater] = useState(500);
  const [insurance, setInsurance] = useState(400);
  const [other, setOther] = useState(500);

  const total = electricity + heating + water + insurance + other;

  return (
    <CalculatorShell
      title="Operating Costs"
      description="Calculate your home's ongoing running costs."
    >
      {[
        ["Electricity", electricity, setElectricity],
        ["Heating", heating, setHeating],
        ["Water and sewage", water, setWater],
        ["Insurance", insurance, setInsurance],
        ["Other", other, setOther],
      ].map(([label, value, setter]) => (
        <div key={label as string} className="mb-5">
          <label>{label as string} (SEK/month)</label>
          <input
            type="number"
            value={value as number}
            onChange={(e) => (setter as (v: number) => void)(Number(e.target.value))}
            className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
          />
        </div>
      ))}

      <div className="mt-8 bg-purple-500/10 rounded-xl p-5">
        <p className="text-purple-300 text-sm">Total running costs</p>
        <h2 className="text-3xl font-bold mt-2">
          {total.toLocaleString("sv-SE")} kr/month
        </h2>
      </div>
    </CalculatorShell>
  );
}
