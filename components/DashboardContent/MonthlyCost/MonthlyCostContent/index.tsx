"use client";

import { useState } from "react";
import CalculatorShell from "@/components/CalculatorShell";
import MonthlyCostInputs from "../MonthlyCostInputs";
import MonthlyCostResult from "../MonthlyCostResult";
import MonthlyCostFormula from "../MonthlyCostFormula";

export default function MonthlyCostContent() {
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
      {/* props */}
      <MonthlyCostInputs
        interest={interest}
        amortization={amortization}
        fee={fee}
        running={running}
        onInterestChange={setInterest}
        onAmortizationChange={setAmortization}
        onFeeChange={setFee}
        onRunningChange={setRunning}
      />

      <MonthlyCostResult total={total} />

      <MonthlyCostFormula
        interest={interest}
        amortization={amortization}
        fee={fee}
        running={running}
      />
    </CalculatorShell>
  );
}
