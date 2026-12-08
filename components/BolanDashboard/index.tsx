
// "use client";

// import { useMemo, useState } from "react";

// const formatSEK = (value: number) =>
//   new Intl.NumberFormat("sv-SE", {
//     style: "currency",
//     currency: "SEK",
//     maximumFractionDigits: 0,
//   }).format(value);

// const formatPercent = (value: number) =>
//   `${value.toFixed(1)}%`;

// export default function BolanDashboard() {
//   const [price, setPrice] = useState(2500000);
//   const [depositPercent, setDepositPercent] = useState(10);
//   const [interestRate, setInterestRate] = useState(3.5);
//   const [operatingCost, setOperatingCost] = useState(2500);
//   const [fee, setFee] = useState(4500);
//   const [extraAmortization, setExtraAmortization] = useState(0);
//   const [borrowers, setBorrowers] = useState(1);

//   const data = useMemo(() => {
//     const safePrice = Math.max(0, price);
//     const safeDeposit = Math.min(
//       100,
//       Math.max(0, depositPercent)
//     );

//     const deposit = safePrice * (safeDeposit / 100);
//     const loan = safePrice - deposit;

//     const ltv = safePrice > 0 ? (loan / safePrice) * 100 : 0;

//     // Swedish statutory minimum amortization
//     const statutoryAmortizationPercent =
//       ltv > 70 ? 2 : ltv > 50 ? 1 : 0;

//     const monthlyInterest =
//       (loan * Math.max(0, interestRate)) / 100 / 12;

//     const monthlyAmortization =
//       (loan * statutoryAmortizationPercent) / 100 / 12;

//     const monthlyExtraAmortization =
//       Math.max(0, extraAmortization);

//     const annualInterest = monthlyInterest * 12;

//     // Simplified Swedish interest tax reduction estimate.
//     // Assumes secured mortgage, sufficient tax liability,
//     // and distributes interest equally among borrowers.
//     const annualInterestPerBorrower =
//       annualInterest / Math.max(1, borrowers);

//     const reductionPerBorrower =
//       Math.min(annualInterestPerBorrower, 100000) * 0.3 +
//       Math.max(annualInterestPerBorrower - 100000, 0) * 0.21;

//     const totalTaxReduction =
//       reductionPerBorrower * Math.max(1, borrowers);

//     const monthlyTaxReduction = totalTaxReduction / 12;

//     const monthlyTotalBeforeTax =
//       monthlyInterest +
//       monthlyAmortization +
//       monthlyExtraAmortization +
//       Math.max(0, operatingCost) +
//       Math.max(0, fee);

//     const monthlyTotalAfterTax =
//       monthlyTotalBeforeTax - monthlyTaxReduction;

//     const annualTotalBeforeTax =
//       monthlyTotalBeforeTax * 12;

//     const annualTotalAfterTax =
//       monthlyTotalAfterTax * 12;

//     return {
//       deposit,
//       loan,
//       ltv,
//       statutoryAmortizationPercent,
//       monthlyInterest,
//       monthlyAmortization,
//       monthlyExtraAmortization,
//       annualInterest,
//       monthlyTaxReduction,
//       monthlyTotalBeforeTax,
//       monthlyTotalAfterTax,
//       annualTotalBeforeTax,
//       annualTotalAfterTax,
//     };
//   }, [
//     price,
//     depositPercent,
//     interestRate,
//     operatingCost,
//     fee,
//     extraAmortization,
//     borrowers,
//   ]);

//   const maxChartValue = Math.max(
//     data.monthlyInterest,
//     data.monthlyAmortization,
//     operatingCost,
//     fee,
//     1
//   );

//   const inputClass =
//     "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

//   const labelClass =
//     "mb-1.5 block text-sm font-medium text-slate-600";

//   function SummaryCard({
//     title,
//     value,
//     subtitle,
//     color = "text-slate-900",
//   }: {
//     title: string;
//     value: string;
//     subtitle: string;
//     color?: string;
//   }) {
//     return (
//       <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//         <p className="text-sm text-slate-500">{title}</p>
//         <p className={`mt-2 text-2xl font-bold ${color}`}>
//           {value}
//         </p>
//         <p className="mt-1 text-xs text-slate-400">
//           {subtitle}
//         </p>
//       </div>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-slate-50 p-4 text-slate-900 md:p-8">
//       <div className="mx-auto max-w-7xl space-y-8">

//         {/* HEADER */}
//         <header className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
//           <div>
//             <p className="text-sm font-semibold text-blue-600">
//               PERSONAL FINANCE
//             </p>
//             <h1 className="mt-1 text-3xl font-bold">
//               Bolån Dashboard
//             </h1>
//             <p className="mt-2 text-slate-500">
//               Swedish mortgage calculator & financial overview
//             </p>
//           </div>

//           <div className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-700">
//             <span className="font-semibold">Currency:</span> SEK
//           </div>
//         </header>

//         {/* MAIN MONTHLY COST */}
//         <section className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg md:p-8">
//           <p className="text-sm text-blue-100">
//             Estimated monthly housing cost after tax reduction
//           </p>

//           <h2 className="mt-3 text-4xl font-bold md:text-5xl">
//             {formatSEK(data.monthlyTotalAfterTax)}
//           </h2>

//           <p className="mt-3 text-blue-100">
//             {formatSEK(data.monthlyTotalBeforeTax)} before
//             estimated tax reduction
//           </p>

//           <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
//             <div>
//               <p className="text-xs text-blue-100">
//                 Property price
//               </p>
//               <p className="mt-1 font-semibold">
//                 {formatSEK(price)}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs text-blue-100">
//                 Down payment
//               </p>
//               <p className="mt-1 font-semibold">
//                 {formatSEK(data.deposit)}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs text-blue-100">
//                 Mortgage
//               </p>
//               <p className="mt-1 font-semibold">
//                 {formatSEK(data.loan)}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs text-blue-100">
//                 Loan-to-value
//               </p>
//               <p className="mt-1 font-semibold">
//                 {formatPercent(data.ltv)}
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* SUMMARY CARDS */}
//         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           <SummaryCard
//             title="Kontantinsats"
//             value={formatSEK(data.deposit)}
//             subtitle={`${depositPercent}% of property price`}
//             color="text-blue-600"
//           />

//           <SummaryCard
//             title="Bolån"
//             value={formatSEK(data.loan)}
//             subtitle="Total mortgage amount"
//           />

//           <SummaryCard
//             title="Monthly interest"
//             value={formatSEK(data.monthlyInterest)}
//             subtitle={`${interestRate}% annual interest`}
//             color="text-orange-600"
//           />

//           <SummaryCard
//             title="Monthly amortization"
//             value={formatSEK(data.monthlyAmortization)}
//             subtitle={`${data.statutoryAmortizationPercent}% statutory minimum / year`}
//             color="text-green-600"
//           />
//         </section>

//         {/* INPUTS AND BREAKDOWN */}
//         <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">

//           {/* INPUT PANEL */}
//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <h2 className="mb-6 text-xl font-bold">
//               Calculator Settings
//             </h2>

//             <div className="space-y-5">
//               <div>
//                 <label className={labelClass}>
//                   Property price (Bostadspris)
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   className={inputClass}
//                   value={price}
//                   onChange={(e) =>
//                     setPrice(Math.max(0, Number(e.target.value)))
//                   }
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   Kontantinsats (%)
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   max="100"
//                   className={inputClass}
//                   value={depositPercent}
//                   onChange={(e) =>
//                     setDepositPercent(
//                       Math.min(
//                         100,
//                         Math.max(0, Number(e.target.value))
//                       )
//                     )
//                   }
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   Interest rate (Ränta %)
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   step="0.1"
//                   className={inputClass}
//                   value={interestRate}
//                   onChange={(e) =>
//                     setInterestRate(
//                       Math.max(0, Number(e.target.value))
//                     )
//                   }
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   Operating costs / month (Driftkostnad)
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   className={inputClass}
//                   value={operatingCost}
//                   onChange={(e) =>
//                     setOperatingCost(
//                       Math.max(0, Number(e.target.value))
//                     )
//                   }
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   Monthly housing fee (Avgift)
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   className={inputClass}
//                   value={fee}
//                   onChange={(e) =>
//                     setFee(Math.max(0, Number(e.target.value)))
//                   }
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   Extra amortization / month
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   className={inputClass}
//                   value={extraAmortization}
//                   onChange={(e) =>
//                     setExtraAmortization(
//                       Math.max(0, Number(e.target.value))
//                     )
//                   }
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   Number of borrowers
//                 </label>
//                 <select
//                   className={inputClass}
//                   value={borrowers}
//                   onChange={(e) =>
//                     setBorrowers(Number(e.target.value))
//                   }
//                 >
//                   <option value={1}>1 borrower</option>
//                   <option value={2}>2 borrowers</option>
//                 </select>
//               </div>
//             </div>
//           </div>

//           {/* MONTHLY BREAKDOWN */}
//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
//             <h2 className="mb-6 text-xl font-bold">
//               Monthly Cost Breakdown
//             </h2>

//             <div className="space-y-5">
//               {[
//                 {
//                   label: "Interest (Ränta)",
//                   value: data.monthlyInterest,
//                   color: "bg-orange-500",
//                 },
//                 {
//                   label: "Amortization (Amortering)",
//                   value: data.monthlyAmortization,
//                   color: "bg-blue-500",
//                 },
//                 {
//                   label: "Operating cost (Drift)",
//                   value: operatingCost,
//                   color: "bg-purple-500",
//                 },
//                 {
//                   label: "Housing fee (Avgift)",
//                   value: fee,
//                   color: "bg-indigo-500",
//                 },
//               ].map((item) => (
//                 <div key={item.label}>
//                   <div className="mb-2 flex justify-between text-sm">
//                     <span className="text-slate-600">
//                       {item.label}
//                     </span>
//                     <span className="font-semibold">
//                       {formatSEK(item.value)}
//                     </span>
//                   </div>

//                   <div className="h-3 overflow-hidden rounded-full bg-slate-100">
//                     <div
//                       className={`h-full rounded-full ${item.color}`}
//                       style={{
//                         width: `${
//                           (item.value / maxChartValue) * 100
//                         }%`,
//                       }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-8 rounded-xl bg-slate-50 p-5">
//               <div className="flex justify-between">
//                 <span className="text-slate-600">
//                   Monthly total before tax reduction
//                 </span>
//                 <strong>
//                   {formatSEK(data.monthlyTotalBeforeTax)}
//                 </strong>
//               </div>

//               <div className="mt-3 flex justify-between text-green-700">
//                 <span>Estimated interest tax reduction</span>
//                 <strong>
//                   -{formatSEK(data.monthlyTaxReduction)}
//                 </strong>
//               </div>

//               <div className="mt-4 border-t border-slate-200 pt-4">
//                 <div className="flex justify-between text-lg font-bold">
//                   <span>Monthly net estimate</span>
//                   <span className="text-blue-700">
//                     {formatSEK(data.monthlyTotalAfterTax)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ANNUAL OVERVIEW */}
//         <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//           <h2 className="mb-6 text-xl font-bold">
//             Annual Financial Overview
//           </h2>

//           <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
//             <div>
//               <p className="text-sm text-slate-500">
//                 Annual interest
//               </p>
//               <p className="mt-2 text-2xl font-bold">
//                 {formatSEK(data.annualInterest)}
//               </p>
//             </div>

//             <div>
//               <p className="text-sm text-slate-500">
//                 Annual cost before tax reduction
//               </p>
//               <p className="mt-2 text-2xl font-bold">
//                 {formatSEK(data.annualTotalBeforeTax)}
//               </p>
//             </div>

//             <div>
//               <p className="text-sm text-slate-500">
//                 Annual cost after estimated tax reduction
//               </p>
//               <p className="mt-2 text-2xl font-bold text-green-700">
//                 {formatSEK(data.annualTotalAfterTax)}
//               </p>
//             </div>
//           </div>
//         </section>

//         <footer className="text-xs leading-relaxed text-slate-500">
//           This dashboard provides estimates, not a binding loan offer.
//           Amortization requirements and tax reductions depend on
//           Swedish regulations and individual circumstances.
//           The tax reduction estimate assumes secured mortgage
//           interest, sufficient tax liability, and equal division
//           of interest between borrowers.
//         </footer>
//       </div>
//     </main>
//   );
// }



"use client";

import { useState } from "react";
import Link from "next/link";
import { useCurrency } from "@/context/CurrencyContext";
import CurrencyDropdown from "../CurrencyDropdown";

export default function KontantinsatsCalculator() {
  const { currency, formatMoney } = useCurrency();

  const [housePrice, setHousePrice] = useState("");
  const [percentage, setPercentage] = useState("10");

  const price = Number(housePrice);
  const depositRate = Number(percentage);

  const isValid =
    housePrice !== "" &&
    Number.isFinite(price) &&
    price > 0 &&
    Number.isFinite(depositRate) &&
    depositRate >= 0 &&
    depositRate <= 100;

  const deposit = isValid
    ? price * (depositRate / 100)
    : 0;

  const remaining = isValid ? price - deposit : 0;

  const inputStyles =
    "w-full rounded-lg border border-purple-300/20 bg-purple-500/10 px-4 py-3 text-white outline-none transition placeholder:text-purple-200/50 focus:border-purple-300 focus:bg-purple-500/15";

  const percentages = ["10", "15", "20", "25"];

  return (
    <main className="min-h-screen bg-[#08070D] px-3 py-6 text-white sm:px-6 sm:py-10 lg:py-12">
      <div className="mx-auto w-full max-w-3xl">

        {/* HEADER */}
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-3 text-sm font-semibold text-purple-300">
            STEP 1 · BEFORE APPLYING FOR A MORTGAGE
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            Kontantinsats Calculator
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-400 sm:text-base">
            Find out how much money you need to save
            before buying a house or apartment.
          </p>

          <div className="mt-5 flex justify-center">
            <div className="w-full max-w-[220px]">
              <CurrencyDropdown />
            </div>
          </div>
        </div>

        {/* CALCULATOR */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-xl sm:p-6 md:p-8">

          <div className="space-y-6">

            {/* HOUSE PRICE */}
            <div>
              <label className="mb-2 block text-sm text-neutral-300">
                House / Apartment Price ({currency})
              </label>

              <input
                type="number"
                min="1"
                value={housePrice}
                onChange={(e) => setHousePrice(e.target.value)}
                placeholder="Example: 2000000"
                className={inputStyles}
              />

              <p className="mt-2 text-xs text-neutral-500">
                Enter the total price of the property you want to buy.
              </p>
            </div>

            {/* DEPOSIT PERCENTAGE */}
            <div>
              <label className="mb-3 block text-sm text-neutral-300">
                How much do you want to pay yourself?
              </label>

              <div className="grid grid-cols-4 gap-2">
                {percentages.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setPercentage(value)}
                    className={`rounded-lg border py-3 text-sm font-semibold transition ${
                      percentage === value
                        ? "border-purple-300 bg-purple-500/20 text-purple-200"
                        : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-purple-300/40"
                    }`}
                  >
                    {value}%
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm text-neutral-400">
                  Or enter your own percentage
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.5"
                  value={percentage}
                  onChange={(e) => setPercentage(e.target.value)}
                  className={inputStyles}
                />
              </div>
            </div>

            {/* RESULTS */}
            <div className="rounded-xl border border-purple-300/20 bg-purple-500/10 p-5 sm:p-6">

              <p className="text-sm text-neutral-400">
                Your required deposit
              </p>

              <h2 className="mt-3 break-words text-3xl font-bold text-purple-300 sm:text-4xl">
                {formatMoney(deposit)}
              </h2>

              <p className="mt-2 text-sm text-neutral-400">
                {percentage}% of the property price
              </p>

              {/* PROGRESS BAR */}
              <div className="mt-6">
                <div className="mb-2 flex justify-between text-xs text-neutral-400">
                  <span>Your deposit</span>
                  <span>Remaining amount</span>
                </div>

                <div className="flex h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="bg-purple-300 transition-all duration-300"
                    style={{
                      width: `${isValid ? depositRate : 0}%`,
                    }}
                  />

                  <div
                    className="bg-white/20 transition-all duration-300"
                    style={{
                      width: `${isValid ? 100 - depositRate : 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-neutral-400">
                    Property price
                  </span>

                  <span>
                    {formatMoney(isValid ? price : 0)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-neutral-400">
                    Your deposit ({percentage}%)
                  </span>

                  <span className="font-semibold text-purple-300">
                    {formatMoney(deposit)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-neutral-400">
                    Remaining amount
                  </span>

                  <span>
                    {formatMoney(remaining)}
                  </span>
                </div>

              </div>
            </div>

            {/* VALIDATION */}
            {housePrice !== "" && !isValid && (
              <p className="text-sm text-red-400">
                Please enter a valid property price and
                a deposit percentage between 0 and 100.
              </p>
            )}

            {/* RESET */}
            <button
              type="button"
              onClick={() => {
                setHousePrice("");
                setPercentage("10");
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
            What is Kontantinsats?
          </h3>

          <p className="mt-2 text-sm leading-6 text-neutral-400">
            Kontantinsats is the money you contribute yourself
            when buying a house or apartment. The remaining
            amount can be financed through a mortgage (Bolån),
            subject to bank approval.
          </p>

          <p className="mt-3 text-sm leading-6 text-purple-300">
            Formula: Property Price × Deposit Percentage ÷ 100
          </p>
        </div>

        {/* NEXT STEP */}
        <div className="mt-6 rounded-xl border border-purple-300/20 bg-purple-500/10 p-5 text-center">
          <p className="text-sm text-neutral-400">
            Have an idea of how much deposit you need?
          </p>

          <h3 className="mt-2 text-lg font-bold">
            Ready to calculate your mortgage?
          </h3>

          <Link
            href="/calculators/bolan"
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-purple-400 px-5 py-3 font-semibold text-black transition hover:bg-purple-300 sm:w-auto"
          >
            Continue to Step 2 →
          </Link>
        </div>

        {/* BACK */}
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
