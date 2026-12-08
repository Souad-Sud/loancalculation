"use client";

import { useState } from "react";
import Link from "next/link";

export default function MortgagePage() {
  const [price, setPrice] = useState(0);
  const [deposit, setDeposit] = useState(0);
  const [interest, setInterest] = useState(0);
  const [years, setYears] = useState(0);

  // Age planning
  const [age, setAge] = useState(0);
  const [retirementAge, setRetirementAge] = useState(0);

  // Mortgage calculations
  const loan = Math.max(0, price - deposit);

  const monthlyInterest = (loan * (interest / 100)) / 12;

  const monthlyPrincipal = years > 0 ? loan / (years * 12) : 0;

  const monthlyPayment = monthlyInterest + monthlyPrincipal;

  // Retirement calculations
  const validAge =
    age > 0 && age <= 100 && retirementAge > age && retirementAge <= 100;

  const yearsUntilRetirement = validAge ? retirementAge - age : 0;

  const payoffAge = age + years;

  const remainingBalance =
    validAge && years > 0
      ? Math.max(
          0,
          loan -
            monthlyPrincipal * Math.min(yearsUntilRetirement * 12, years * 12),
        )
      : 0;

  // Currency formatting
  const money = (value: number) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <main className="min-h-screen bg-[#08070D] text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}

        <Link href="/dashboard" className="text-purple-400 text-sm">
          ← Back to dashboard
        </Link>

        <h1 className="text-3xl font-bold mt-8">Mortgage</h1>

        <p className="text-neutral-400 mt-2">
          Estimate your mortgage and monthly loan payments.
        </p>

        <div className="bg-[#12101B] border border-white/10 rounded-2xl p-6 mt-8 space-y-6">
          {/* PROPERTY PRICE */}

          <div>
            <label className="text-sm text-neutral-300">
              Property price (SEK)
            </label>

            <input
              type="number"
              min="0"
              value={price}
              onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
              className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
            />
          </div>

          {/* DEPOSIT */}

          <div>
            <label className="text-sm text-neutral-300">Deposit (SEK)</label>

            <input
              type="number"
              min="0"
              value={deposit}
              onChange={(e) => setDeposit(Math.max(0, Number(e.target.value)))}
              className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
            />
          </div>

          {/* INTEREST RATE */}

          <div>
            <label className="text-sm text-neutral-300">
              Interest rate (%)
            </label>

            <input
              type="number"
              min="0"
              step="0.1"
              value={interest}
              onChange={(e) => setInterest(Math.max(0, Number(e.target.value)))}
              className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
            />
          </div>

          {/* LOAN PERIOD */}

          <div>
            <label className="text-sm text-neutral-300">
              Loan period (years)
            </label>

            <input
              type="number"
              min="0"
              value={years}
              onChange={(e) => setYears(Math.max(0, Number(e.target.value)))}
              className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
            />
          </div>

          {/* AGE & RETIREMENT + RESULTS */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* AGE & RETIREMENT PLANNING */}

            <div className="border border-purple-500/20 bg-purple-500/5 rounded-2xl p-5 space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-purple-300">
                  Age & Retirement Planning
                </h2>

                <p className="text-sm text-neutral-400 mt-1">
                  See how your mortgage fits into your retirement plans.
                </p>
              </div>

              <div>
                <label className="text-sm text-neutral-300">
                  Your current age
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(Math.max(0, Number(e.target.value)))}
                  className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
                />
              </div>

              <div>
                <label className="text-sm text-neutral-300">
                  Expected retirement age
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={retirementAge}
                  onChange={(e) =>
                    setRetirementAge(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
                />
              </div>
            </div>

            {/* RETIREMENT RESULTS */}

            <div className="border border-white/10 bg-white/[0.04] rounded-2xl p-5 space-y-5">
              <h2 className="text-lg font-semibold">Retirement Results</h2>

              <div>
                <p className="text-sm text-neutral-400">
                  Mortgage paid off at age
                </p>

                <p className="text-2xl font-bold mt-2 text-purple-300">
                  {age > 0 && years > 0 ? payoffAge : 0}
                </p>
              </div>

              <div>
                <p className="text-sm text-neutral-400">
                  Years until retirement
                </p>

                <p className="text-2xl font-bold mt-2">
                  {yearsUntilRetirement}
                </p>
              </div>

              <div>
                <p className="text-sm text-neutral-400">
                  Mortgage remaining at retirement
                </p>

                <p className="text-2xl font-bold mt-2">
                  {money(remainingBalance)}
                </p>
              </div>

              {!validAge && (
                <p className="text-xs text-neutral-500">
                  Enter your current age and expected retirement age to
                  calculate your retirement results.
                </p>
              )}
            </div>
          </div>

          {/* TOTAL MORTGAGE */}

          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-5">
            <p className="text-sm text-purple-300">Total mortgage</p>

            <p className="text-3xl font-bold mt-2">{money(loan)}</p>
          </div>

          {/* MONTHLY PAYMENT */}

          <div className="bg-white/[0.04] rounded-xl p-5">
            <p className="text-sm text-neutral-400">
              Estimated monthly payment
            </p>

            <p className="text-2xl font-bold mt-2">{money(monthlyPayment)}</p>

            <p className="text-xs text-neutral-500 mt-2">
              Includes estimated interest and straight-line principal repayment.
            </p>
          </div>

          {/* PAYMENT BREAKDOWN */}

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/[0.04] rounded-xl p-4">
              <p className="text-sm text-neutral-400">Monthly interest</p>

              <p className="font-semibold mt-2">{money(monthlyInterest)}</p>
            </div>

            <div className="bg-white/[0.04] rounded-xl p-4">
              <p className="text-sm text-neutral-400">Monthly principal</p>

              <p className="font-semibold mt-2">{money(monthlyPrincipal)}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
