"use client";

import { useState } from "react";
import CalculatorShell from "@/components/CalculatorShell";
import MortgageAmountInput from "../MortgageAmountInput";
import RepaymentRateInput from "../RepaymentRateInput";
import AmortizationResult from "../AmortizationResult";
import AmortizationFormula from "../AmortizationFormula";

export default function AmortizationContent() {
  const [loan, setLoan] = useState(2700000);
  const [rate, setRate] = useState(2);

  const monthly = (loan * rate) / 100 / 12;

  return (
    <CalculatorShell
      title="Amortization"
      description="Estimate monthly principal repayment."
    >
      <MortgageAmountInput loan={loan} onLoanChange={setLoan} />

      <RepaymentRateInput rate={rate} onRateChange={setRate} />

      <AmortizationResult monthly={monthly} />
      <AmortizationFormula loan={loan} rate={rate} />
    </CalculatorShell>
  );
}
