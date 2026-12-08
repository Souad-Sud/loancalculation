"use client";

import { useState } from "react";
import Link from "next/link";

export default function DownPaymentPage() {
  const [price, setPrice] = useState(3000000);
  const [percentage, setPercentage] = useState(10);

  const deposit = (price * percentage) / 100;
  const mortgage = price - deposit;
  const mortgagePercentage = 100 - percentage;

  const money = (value: number) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <main className="min-h-screen bg-[#08070D] text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="text-purple-400 text-sm">
          ← Back to dashboard
        </Link>

        <h1 className="text-3xl font-bold mt-8">Down Payment</h1>
        <p className="text-neutral-400 mt-2">
          Calculate how much money you need to put down for your home.
        </p>

        <div className="bg-[#12101B] border border-white/10 rounded-2xl p-6 mt-8">
          <label className="text-sm text-neutral-300">
            Property price (SEK)
          </label>

          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
            className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4 outline-none focus:border-purple-500"
          />

          <label className="block text-sm text-neutral-300 mt-8 mb-3">
            Deposit percentage
          </label>

          <select
            value={percentage}
            onChange={(e) => setPercentage(Number(e.target.value))}
            className="w-full bg-[#08070D] border border-white/10 rounded-xl p-4 outline-none focus:border-purple-500"
          >
            {[
              10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 30, 35, 40, 50,
            ].map((value) => (
              <option key={value} value={value}>
                {value}%
              </option>
            ))}
          </select>

          <label className="block text-sm text-neutral-300 mt-6">
            Or enter a custom percentage
          </label>

          <input
            type="number"
            min="10"
            max="100"
            step="0.1"
            value={percentage}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (value >= 10 && value <= 100) {
                setPercentage(value);
              } else if (e.target.value === "") {
                setPercentage(10);
              }
            }}
            className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4 outline-none focus:border-purple-500"
          />

          <p className="text-xs text-neutral-500 mt-2">
            You can enter any percentage between 10% and 100%.
          </p>

          <div className="mt-8 space-y-4">
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-5">
              <p className="text-sm text-purple-300">Your deposit</p>
              <p className="text-3xl font-bold mt-2">{money(deposit)}</p>
              <p className="text-sm text-neutral-400 mt-2">
                {percentage}% of the property price
              </p>
            </div>

            <div className="bg-white/[0.04] rounded-xl p-5">
              <p className="text-sm text-neutral-400">Remaining mortgage</p>
              <p className="text-2xl font-bold mt-2">{money(mortgage)}</p>
              <p className="text-sm text-neutral-500 mt-2">
                {mortgagePercentage}% of the property price
              </p>
            </div>

            <div className="bg-white/[0.04] rounded-xl p-5">
              <p className="text-sm text-neutral-400">Total property price</p>
              <p className="text-xl font-semibold mt-2">{money(price)}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
