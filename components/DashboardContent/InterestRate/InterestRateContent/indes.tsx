"use client";

import { useState } from "react";
import CalculatorShell from "@/components/CalculatorShell";
import MortgageAmountInput from "../MortgageAmountInput";
import InterestRateInput from "../InterestRateInput";
import InterestResult from "../InterestResult";
import InterestFormula from "../InterestFormula";

export default function InterestRateContent() {
  const [loan, setLoan] = useState(2700000);
  const [rate, setRate] = useState(3.5);

  const monthly = (loan * rate) / 100 / 12;

  return (
    <CalculatorShell
      title="Interest Rate"
      description="Calculate your monthly mortgage interest."
    >
      <MortgageAmountInput loan={loan} onLoanChange={setLoan} />

      <InterestRateInput rate={rate} onRateChange={setRate} />

      <InterestResult monthly={monthly} />

      <InterestFormula loan={loan} rate={rate} />
    </CalculatorShell>
  );
}
