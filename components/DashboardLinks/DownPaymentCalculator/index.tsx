"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function DownPaymentCalculator() {
  const [price, setPrice] = useState(3000000);
  const [percentage, setPercentage] = useState(10);
  const deposit = (price * percentage) / 100;
  const mortgage = price - deposit;
  const mortgagePercentage = 100 - percentage;

  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const money = (value: number) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(value);

  const handleSave = async () => {
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) {
        setError("Please log in to save your calculation.");
        router.push("/auth/login");
        return;
      }
      const { error: saveError } = await supabase
        .from("down_payment_calculations")
        .insert({
          user_id: user.id,
          property_price: price,
          deposit_percentage: percentage,
          deposit_amount: deposit,
          mortgage_amount: mortgage,
          mortgage_percentage: mortgagePercentage,
        });
      if (saveError) {
        throw saveError;
      }
      setSaved(true);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while saving.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-[#12101B] border border-white/10 rounded-2xl p-6 mt-8">
      <label className="text-sm text-neutral-300">Property price (SEK)</label>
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
        {[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 30, 35, 40, 50].map(
          (value) => (
            <option key={value} value={value}>
              {value}%
            </option>
          ),
        )}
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

      <div className="mt-8">
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-semibold rounded-xl p-4 transition"
        >
          {saving ? "Saving..." : "Save Calculation"}
        </button>
        {saved && (
          <div className="mt-4 bg-green-500/10 border border-green-500/20 rounded-xl p-4">
            <p className="text-green-400 font-semibold">
              Your calculation is saved!
            </p>

            <Link
              href="/profile"
              className="text-purple-400 underline text-sm mt-2 inline-block"
            >
              Click here to view your profile →
            </Link>
          </div>
        )}
       
        {error && <p className="text-red-400 text-sm mt-4">{error}</p>}
      </div>
    </div>
  );
}
