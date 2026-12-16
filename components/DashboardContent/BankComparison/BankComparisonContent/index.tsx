"use client";

import { useState } from "react";
import CalculatorShell from "@/components/CalculatorShell";
import { initialBanks } from "@/data/bank-comparison";
import LoanAmountInput from "../LoanAmountInput";
import BankList from "../BankList";

export default function BankComparisonContent() {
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
      <LoanAmountInput loan={loan} onLoanChange={setLoan} />
      <BankList banks={banks} loan={loan} onRateChange={updateRate} />

      <p className="text-xs text-neutral-500 mt-6">
        Example starting rates only. Replace them with actual offers from each
        bank. This comparison excludes fees and tax effects.
      </p>
    </CalculatorShell>
  );
}
