"use client";
"use client";

import { useState } from "react";
import Link from "next/link";
import CurrencyDropdown from "../CurrencyDropdown";
import { useCurrency } from "@/context/CurrencyContext";

export default function LoanCalculation() {
  const { currency, formatMoney } = useCurrency();
  const [housePrice, setHousePrice] = useState("");
  const [deposit, setDeposit] = useState("");
  const [interestRate, setInterestRate] = useState("4");
  const [loanYears, setLoanYears] = useState("25");

  const price = Number(housePrice);
  const downPayment = Number(deposit);
  const rate = Number(interestRate);
  const years = Number(loanYears);

  const isValid =
    housePrice !== "" &&
    deposit !== "" &&
    Number.isFinite(price) &&
    Number.isFinite(downPayment) &&
    price > 0 &&
    downPayment >= 0 &&
    downPayment <= price;

  const loanAmount = isValid ? price - downPayment : 0;

  const depositPercentage =
    isValid && price > 0 ? (downPayment / price) * 100 : 0;

  const isLoanSettingsValid =
    interestRate !== "" &&
    loanYears !== "" &&
    Number.isFinite(rate) &&
    Number.isFinite(years) &&
    rate >= 0 &&
    years >= 1 &&
    years <= 50;

  const numberOfPayments = years * 12;
  const monthlyRate = rate / 100 / 12;

  const monthlyPayment =
    isValid && isLoanSettingsValid && loanAmount > 0
      ? monthlyRate === 0
        ? loanAmount / numberOfPayments
        : (loanAmount * monthlyRate) /
          (1 - Math.pow(1 + monthlyRate, -numberOfPayments))
      : 0;

  const totalPaid = monthlyPayment * numberOfPayments;
  const totalInterest = totalPaid - loanAmount;

  const inputStyles =
    "w-full rounded-lg border border-purple-300/20 bg-purple-500/10 px-4 py-3 text-white outline-none transition placeholder:text-purple-200/50 focus:border-purple-300 focus:bg-purple-500/15";

  return (
    <main className="min-h-screen bg-[#08070D] px-3 py-6 text-white sm:px-6 sm:py-10 lg:py-12">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center sm:mb-10">
          <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            House Loan Calculator
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neatral-400 sm:text-base">
            Calculate your mortgage and estimated monthly payments.
          </p>
          <div className="mt-5 flex w-full justify-center px-2">
            <div className="w-full max-w-[220px] sm:max-w-xs">
              <CurrencyDropdown />
            </div>
          </div>
        </div>

        {/* Calculator */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-xl sm:p-6 md:p-8">
          <div className="space-y-5 sm:space-y-6">
            {/* House Price */}
            <div>
              <label className="mb-2 block text-sm text-neutral-300">
                House / Apartment Price ({currency})
              </label>

              <input
                type="number"
                min="1"
                value={housePrice}
                onChange={(e) => setHousePrice(e.target.value)}
                placeholder="Example: 300000"
                className={inputStyles}
              />
            </div>

            {/* Deposit */}
            <div>
              <label className="mb-2 block text-sm text-neutral-300">
                Your Deposit ({currency})
              </label>

              <input
                type="number"
                min="0"
                value={deposit}
                onChange={(e) => setDeposit(e.target.value)}
                placeholder="Example: 60000"
                className={inputStyles}
              />
            </div>

            {/* Deposit Percentage */}
            {isValid && (
              <div className="rounded-lg border border-purple-300/10 bg-purple-500/5 p-4">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-neutral-400">
                    Your deposit percentage
                  </span>

                  <span className="font-semibold text-purple-300">
                    {depositPercentage.toFixed(1)}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-purple-300"
                    style={{ width: `${depositPercentage}%` }}
                  />
                </div>
              </div>
            )}

            {/* Interest Rate */}
            <div>
              <label className="mb-2 block text-sm text-neutral-300">
                Annual Interest Rate (%)
              </label>

              <input
                type="number"
                min="0"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                placeholder="Example: 4"
                className={inputStyles}
              />
            </div>

            {/* Loan Term */}
            <div>
              <label className="mb-2 block text-sm text-neutral-300">
                Loan Repayment Period (Years)
              </label>

              <input
                type="number"
                min="1"
                max="50"
                value={loanYears}
                onChange={(e) => setLoanYears(e.target.value)}
                placeholder="Example: 25"
                className={inputStyles}
              />
            </div>

            {/* Results */}
            <div className="rounded-xl border border-purple-300/20 bg-purple-500/10 p-6">
              <p className="text-sm text-neutral-400">
                Amount you need to borrow
              </p>

              <h2 className="mt-3 wrap-break-words text-2xl font-bold text-purple-300 sm:text-3xl md:text-4xl">
                {formatMoney(loanAmount)}
              </h2>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-neutral-400">House price</span>
                  <span>{formatMoney(isValid ? price : 0)}</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-neutral-400">Your deposit</span>
                  <span>{formatMoney(isValid ? downPayment : 0)}</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-neutral-400">Bank loan</span>
                  <span>{formatMoney(loanAmount)}</span>
                </div>
              </div>
            </div>

            {/* Monthly Payment */}
            <div className="rounded-xl border border-purple-300/30 bg-purple-500/15 p-6">
              <p className="text-sm text-neutral-400">
                Estimated Monthly Payment
              </p>

              <h2 className="mt-3 wrap-break-words text-2xl font-bold text-purple-300 sm:text-3xl md:text-4xl">
                {formatMoney(monthlyPayment)}
              </h2>

              <p className="mt-2 text-xs text-neutral-400">
                {isLoanSettingsValid
                  ? `${rate}% interest over ${years} years`
                  : "Enter a valid interest rate and loan period"}
              </p>
            </div>

            {/* Additional Details */}
            {isValid && isLoanSettingsValid && (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-4 font-semibold">Loan Breakdown</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Total amount paid</span>
                    <span>{formatMoney(totalPaid)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-400">Total interest</span>
                    <span className="text-purple-300">
                      {formatMoney(totalInterest)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-400">Number of payments</span>
                    <span>{numberOfPayments}</span>
                  </div>
                </div>
              </div>
            )}

            {!isValid && (housePrice !== "" || deposit !== "") && (
              <p className="text-sm text-red-400">
                Please enter a valid house price and deposit. Your deposit
                cannot exceed the house price.
              </p>
            )}

            {!isLoanSettingsValid && (
              <p className="text-sm text-red-400">
                Enter an interest rate of 0% or higher and a loan period between
                1 and 50 years.
              </p>
            )}

            {/* Reset */}
            <button
              type="button"
              onClick={() => {
                setHousePrice("");
                setDeposit("");
                setInterestRate("4");
                setLoanYears("25");
              }}
              className="w-full rounded-lg border border-purple-300/20 py-3 font-semibold text-purple-300 transition hover:bg-purple-500/10"
            >
              Reset calculator
            </button>
          </div>
        </div>

        {/* Information */}
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:mt-6 sm:p-5">
          <h3 className="font-semibold text-white">
            How is your loan calculated?
          </h3>

          <p className="mt-2 text-sm leading-6 text-neutral-400">
            Your bank loan is the property price minus your deposit. The monthly
            payment is calculated using the loan amount, annual interest rate
            and repayment period.
          </p>

          <p className="mt-3 text-sm font-medium text-purple-300">
            Bank Loan = House Price - Deposit
          </p>
        </div>

        {/* Back to Dashboard */}
        <div className="mt-6 text-center">
          <Link
            href="/dashboard"
            className="text-sm text-purple-300 transition hover:text-white"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
