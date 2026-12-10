
"use client";

import { useState } from "react";

const currencies = [
  { code: "USD", name: "US Dollar ($)" },
  { code: "EUR", name: "Euro (€)" },
  { code: "GBP", name: "British Pound (£)" },
  { code: "SEK", name: "Swedish Krona (kr)" },
  { code: "CAD", name: "Canadian Dollar ($)" },
  { code: "AUD", name: "Australian Dollar ($)" },
];

export default function AutoLoanCalculator() {
  const [price, setPrice] = useState(30000);
  const [downPayment, setDownPayment] = useState(5000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(60);
  const [currency, setCurrency] = useState("USD");

  const loanAmount = Math.max(0, price - downPayment);
  const monthlyRate = interestRate / 100 / 12;

  const monthlyPayment =
    loanAmount === 0
      ? 0
      : monthlyRate === 0
        ? loanAmount / loanTerm
        : (loanAmount *
            monthlyRate *
            Math.pow(1 + monthlyRate, loanTerm)) /
          (Math.pow(1 + monthlyRate, loanTerm) - 1);

  const totalPayment = monthlyPayment * loanTerm;
  const totalInterest = totalPayment - loanAmount;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <section className="grid gap-8 rounded-3xl border border-white/10 bg-[#111c2e] p-6 sm:p-10 lg:grid-cols-2">

      {/* Calculator Inputs */}
      <div>
        <h2 className="text-2xl font-bold text-white">
          Calculate Your Car Payments
        </h2>

        <p className="mt-2 text-gray-400">
          Adjust the values below to estimate your monthly payment.
        </p>

        <div className="mt-8 space-y-6">

          {/* Currency */}
          <div>
            <label className="text-sm text-gray-300">
              Select Currency
            </label>

            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1120] p-3 text-white"
            >
              {currencies.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* Vehicle Price */}
          <div>
            <label className="text-sm text-gray-300">
              Vehicle Price ({currency})
            </label>

            <input
              type="number"
              min="0"
              value={price}
              onChange={(e) =>
                setPrice(Math.max(0, Number(e.target.value)))
              }
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1120] p-3 text-white"
            />
          </div>

          {/* Down Payment */}
          <div>
            <label className="text-sm text-gray-300">
              Down Payment ({currency})
            </label>

            <input
              type="number"
              min="0"
              value={downPayment}
              onChange={(e) =>
                setDownPayment(Math.max(0, Number(e.target.value)))
              }
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1120] p-3 text-white"
            />
          </div>

          {/* Interest Rate */}
          <div>
            <label className="text-sm text-gray-300">
              Annual Interest Rate (%)
            </label>

            <input
              type="number"
              min="0"
              step="0.1"
              value={interestRate}
              onChange={(e) =>
                setInterestRate(Math.max(0, Number(e.target.value)))
              }
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1120] p-3 text-white"
            />
          </div>

          {/* Loan Term */}
          <div>
            <label className="text-sm text-gray-300">
              Loan Term
            </label>

            <select
              value={loanTerm}
              onChange={(e) => setLoanTerm(Number(e.target.value))}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1120] p-3 text-white"
            >
              <option value={12}>12 Months</option>
              <option value={24}>24 Months</option>
              <option value={36}>36 Months</option>
              <option value={48}>48 Months</option>
              <option value={60}>60 Months</option>
              <option value={72}>72 Months</option>
              <option value={84}>84 Months</option>
            </select>
          </div>

        </div>
      </div>

      {/* Calculation Results */}
      <div className="rounded-2xl border border-cyan-500/20 bg-[#0b1120] p-6 sm:p-8">

        <p className="text-sm text-gray-400">
          Estimated Monthly Payment
        </p>

        <h3 className="mt-3 text-4xl font-bold text-cyan-400">
          {formatCurrency(monthlyPayment)}
        </h3>

        <div className="mt-8 space-y-5">

          <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
            <span className="text-gray-400">Loan Amount</span>
            <span className="font-semibold text-white">
              {formatCurrency(loanAmount)}
            </span>
          </div>

          <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
            <span className="text-gray-400">Total Interest</span>
            <span className="font-semibold text-white">
              {formatCurrency(totalInterest)}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Total Payment</span>
            <span className="font-semibold text-white">
              {formatCurrency(totalPayment)}
            </span>
          </div>

        </div>

        <p className="mt-8 text-xs leading-5 text-gray-500">
          Estimates assume a fixed interest rate and equal monthly payments.
          Changing the currency changes the displayed currency format, not the
          underlying amount or its exchange-rate value.
        </p>

      </div>
    </section>
  );
}
