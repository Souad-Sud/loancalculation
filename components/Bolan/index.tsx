
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCurrency } from "@/context/CurrencyContext";
import CurrencyDropdown from "../CurrencyDropdown";

export default function Bolan() {
  const { currency, formatMoney } = useCurrency();

  const [housePrice, setHousePrice] = useState("");
  const [deposit, setDeposit] = useState("");
  const [interestRate, setInterestRate] = useState("3.5");
  const [loanYears, setLoanYears] = useState("25");
  const [monthlyFee, setMonthlyFee] = useState("0");

  const price = Number(housePrice);
  const downPayment = Number(deposit);
  const rate = Number(interestRate);
  const years = Number(loanYears);
  const fee = Number(monthlyFee);

  const isValid =
    housePrice !== "" &&
    deposit !== "" &&
    Number.isFinite(price) &&
    Number.isFinite(downPayment) &&
    price > 0 &&
    downPayment >= 0 &&
    downPayment <= price;

  const loanAmount = isValid ? price - downPayment : 0;

  const loanToValue =
    isValid && price > 0
      ? (loanAmount / price) * 100
      : 0;

  // Swedish statutory amortization estimate
  const amortizationRate =
    loanToValue > 70 ? 2 : loanToValue > 50 ? 1 : 0;

  const settingsValid =
    interestRate !== "" &&
    loanYears !== "" &&
    monthlyFee !== "" &&
    Number.isFinite(rate) &&
    Number.isFinite(years) &&
    Number.isFinite(fee) &&
    rate >= 0 &&
    years >= 1 &&
    years <= 50 &&
    fee >= 0;

  const results = useMemo(() => {
    if (!isValid || !settingsValid) {
      return null;
    }

    const monthlyInterest =
      loanAmount * (rate / 100) / 12;

    const monthlyAmortization =
      loanAmount * (amortizationRate / 100) / 12;

    const monthlyMortgageCost =
      monthlyInterest + monthlyAmortization;

    const monthlyTotal =
      monthlyMortgageCost + fee;

    // Estimate total interest over the selected period.
    // Assumes constant interest and equal monthly principal
    // repayments based on the statutory amortization rate.
    const numberOfMonths = years * 12;
    let remainingLoan = loanAmount;
    let totalInterest = 0;
    let totalAmortization = 0;

    for (let month = 0; month < numberOfMonths; month++) {
      const interest =
        remainingLoan * (rate / 100 / 12);

      const repayment = Math.min(
        remainingLoan,
        monthlyAmortization
      );

      totalInterest += interest;
      totalAmortization += repayment;
      remainingLoan -= repayment;

      if (remainingLoan <= 0) break;
    }

    return {
      monthlyInterest,
      monthlyAmortization,
      monthlyMortgageCost,
      monthlyTotal,
      totalInterest,
      totalAmortization,
      remainingLoan,
      annualInterest: monthlyInterest * 12,
      annualAmortization: monthlyAmortization * 12,
    };
  }, [
    isValid,
    settingsValid,
    loanAmount,
    rate,
    years,
    amortizationRate,
    fee,
  ]);

  const inputStyles =
    "w-full rounded-lg border border-purple-300/20 bg-purple-500/10 px-4 py-3 text-white outline-none transition placeholder:text-purple-200/50 focus:border-purple-300 focus:bg-purple-500/15";

  const labelStyles =
    "mb-2 block text-sm text-neutral-300";

  const formatPercent = (value: number) =>
    `${value.toFixed(1)}%`;

  const maxChartValue = Math.max(
    results?.monthlyInterest ?? 0,
    results?.monthlyAmortization ?? 0,
    fee,
    1
  );

  return (
    <main className="min-h-screen bg-[#08070D] px-3 py-6 text-white sm:px-6 sm:py-10 lg:py-12">
      <div className="mx-auto w-full max-w-3xl">

        {/* HEADER */}
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-3 text-sm font-semibold text-purple-300">
            STEP 2 · MORTGAGE CALCULATION
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            House Loan Calculator
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-400">
            Calculate how much you need to borrow and
            estimate your monthly mortgage costs.
          </p>

          <div className="mt-5 flex justify-center">
            <div className="w-full max-w-[220px]">
              <CurrencyDropdown />
            </div>
          </div>
        </div>

        {/* CALCULATOR */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-xl sm:p-6 md:p-8">

          <div className="space-y-5 sm:space-y-6">

            {/* HOUSE PRICE */}
            <div>
              <label className={labelStyles}>
                House / Apartment Price ({currency})
              </label>

              <input
                type="number"
                min="1"
                value={housePrice}
                onChange={(e) => setHousePrice(e.target.value)}
                placeholder="Example: 2500000"
                className={inputStyles}
              />
            </div>

            {/* DEPOSIT */}
            <div>
              <label className={labelStyles}>
                Your Deposit ({currency})
              </label>

              <input
                type="number"
                min="0"
                value={deposit}
                onChange={(e) => setDeposit(e.target.value)}
                placeholder="Example: 250000"
                className={inputStyles}
              />

              {isValid && (
                <p className="mt-2 text-sm text-purple-300">
                  Your deposit: {formatPercent(
                    (downPayment / price) * 100
                  )}
                </p>
              )}
            </div>

            {/* LOAN INTEREST */}
            <div>
              <label className={labelStyles}>
                Annual Interest Rate (%)
              </label>

              <input
                type="number"
                min="0"
                step="0.1"
                value={interestRate}
                onChange={(e) =>
                  setInterestRate(e.target.value)
                }
                className={inputStyles}
              />
            </div>

            {/* LOAN PERIOD */}
            <div>
              <label className={labelStyles}>
                Calculation Period (Years)
              </label>

              <input
                type="number"
                min="1"
                max="50"
                value={loanYears}
                onChange={(e) =>
                  setLoanYears(e.target.value)
                }
                className={inputStyles}
              />
            </div>

            {/* MONTHLY FEE */}
            <div>
              <label className={labelStyles}>
                Monthly Housing Fee / Operating Cost ({currency})
              </label>

              <input
                type="number"
                min="0"
                value={monthlyFee}
                onChange={(e) =>
                  setMonthlyFee(e.target.value)
                }
                placeholder="Example: 3000"
                className={inputStyles}
              />
            </div>

            {/* VALIDATION */}
            {isValid && settingsValid && loanToValue > 90 && (
              <p className="text-sm text-red-400">
                Your deposit is below the general 10% minimum
                required for a new mortgage in Sweden.
              </p>
            )}

            {!isValid && (housePrice !== "" || deposit !== "") && (
              <p className="text-sm text-red-400">
                Please enter a valid property price and deposit.
                The deposit cannot exceed the property price.
              </p>
            )}

            {!settingsValid && (
              <p className="text-sm text-red-400">
                Enter a valid interest rate, monthly fee and
                repayment period between 1 and 50 years.
              </p>
            )}

            {/* MAIN RESULT */}
            <div className="rounded-xl border border-purple-300/20 bg-purple-500/10 p-6">
              <p className="text-sm text-neutral-400">
                Amount you need to borrow (Bolån)
              </p>

              <h2 className="mt-3 break-words text-3xl font-bold text-purple-300 sm:text-4xl">
                {formatMoney(loanAmount)}
              </h2>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-neutral-400">
                    Property price
                  </span>
                  <span>{formatMoney(isValid ? price : 0)}</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-neutral-400">
                    Your deposit
                  </span>
                  <span>{formatMoney(isValid ? downPayment : 0)}</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-neutral-400">
                    Loan-to-value (Belåningsgrad)
                  </span>
                  <span>{formatPercent(loanToValue)}</span>
                </div>
              </div>
            </div>

            {/* MONTHLY COST */}
            <div className="rounded-xl border border-purple-300/30 bg-purple-500/15 p-6">
              <p className="text-sm text-neutral-400">
                Estimated Monthly Cost
              </p>

              <h2 className="mt-3 break-words text-3xl font-bold text-purple-300 sm:text-4xl">
                {formatMoney(results?.monthlyTotal ?? 0)}
              </h2>

              <p className="mt-2 text-xs text-neutral-400">
                Interest + amortization + monthly housing costs.
                Before any interest tax reduction.
              </p>
            </div>

            {/* MONTHLY BREAKDOWN */}
            {results && (
              <>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <h3 className="mb-5 font-semibold">
                    Monthly Payment Breakdown
                  </h3>

                  {[
                    {
                      label: "Interest (Ränta)",
                      value: results.monthlyInterest,
                      color: "bg-purple-400",
                    },
                    {
                      label: "Amortization (Amortering)",
                      value: results.monthlyAmortization,
                      color: "bg-blue-400",
                    },
                    {
                      label: "Housing fee / Operating cost",
                      value: fee,
                      color: "bg-indigo-400",
                    },
                  ].map((item) => (
                    <div key={item.label} className="mb-5 last:mb-0">
                      <div className="mb-2 flex justify-between gap-2 text-sm">
                        <span className="text-neutral-400">
                          {item.label}
                        </span>
                        <span>{formatMoney(item.value)}</span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{
                            width: `${
                              (item.value / maxChartValue) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* AMORTIZATION RULE */}
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <h3 className="mb-3 font-semibold">
                    Amortization Information
                  </h3>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-neutral-400">
                      Your loan-to-value
                    </span>
                    <span>{formatPercent(loanToValue)}</span>
                  </div>

                  <div className="mt-3 flex justify-between gap-3 text-sm">
                    <span className="text-neutral-400">
                      Estimated minimum amortization
                    </span>
                    <span className="font-semibold text-purple-300">
                      {amortizationRate}%
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between gap-3 text-sm">
                    <span className="text-neutral-400">
                      Monthly amortization
                    </span>
                    <span>
                      {formatMoney(results.monthlyAmortization)}
                    </span>
                  </div>
                </div>

                {/* TOTAL INTEREST */}
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <h3 className="mb-4 font-semibold">
                    Loan Summary
                  </h3>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between gap-3">
                      <span className="text-neutral-400">
                        Annual interest (first year estimate)
                      </span>
                      <span>
                        {formatMoney(results.annualInterest)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-neutral-400">
                        Total interest over calculation period
                      </span>
                      <span className="text-purple-300">
                        {formatMoney(results.totalInterest)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-neutral-400">
                        Principal repaid
                      </span>
                      <span>
                        {formatMoney(results.totalAmortization)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3 border-t border-white/10 pt-3">
                      <span className="text-neutral-400">
                        Remaining loan after {years} years
                      </span>
                      <span className="font-semibold">
                        {formatMoney(results.remainingLoan)}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* RESET */}
            <button
              type="button"
              onClick={() => {
                setHousePrice("");
                setDeposit("");
                setInterestRate("3.5");
                setLoanYears("25");
                setMonthlyFee("0");
              }}
              className="w-full rounded-lg border border-purple-300/20 py-3 font-semibold text-purple-300 transition hover:bg-purple-500/10"
            >
              Reset calculator
            </button>
          </div>
        </div>

        {/* INFORMATION */}
        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h3 className="font-semibold">
            How is your mortgage calculated?
          </h3>

          <p className="mt-2 text-sm leading-6 text-neutral-400">
            Your mortgage is the property price minus your
            deposit. Monthly interest is calculated from your
            outstanding loan. Amortization is the amount you
            repay towards the loan principal.
          </p>

          <p className="mt-3 text-sm text-purple-300">
            Bolån = Property Price - Kontantinsats
          </p>
        </div>

        {/* NAVIGATION */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/calculators/kontantinsats"
            className="w-full rounded-lg border border-purple-300/20 py-3 text-center font-semibold text-purple-300 transition hover:bg-purple-500/10"
          >
            ← Back to Step 1
          </Link>

          <Link
            href="/dashboard"
            className="w-full rounded-lg bg-purple-400 py-3 text-center font-semibold text-black transition hover:bg-purple-300"
          >
            Back to Dashboard
          </Link>
        </div>

      </div>
    </main>
  );
}
