
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import MortgageAdvisor from "@/components/MortgageAdvisor";

export default function MortgageCalculator() {
  const [showAI, setShowAI] = useState(false);

  const [price, setPrice] = useState(0);
  const [depositPercentage, setDepositPercentage] = useState(15);
  const [interest, setInterest] = useState(0);
  const [years, setYears] = useState(0);

  const [age, setAge] = useState(0);
  const [retirementAge, setRetirementAge] = useState(0);

  const router = useRouter();
  const supabase = createClient();

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Mortgage calculations
  const deposit = price * (depositPercentage / 100);
  const loan = Math.max(0, price - deposit);

  const monthlyInterest = (loan * (interest / 100)) / 12;

  const monthlyPrincipal =
    years > 0 ? loan / (years * 12) : 0;

  const monthlyPayment = monthlyInterest + monthlyPrincipal;

  // Retirement calculations
  const validAge =
    age > 0 &&
    age <= 100 &&
    retirementAge > age &&
    retirementAge <= 100;

  const yearsUntilRetirement = validAge
    ? retirementAge - age
    : 0;

  const payoffAge = age + years;

  const remainingBalance =
    validAge && years > 0
      ? Math.max(
          0,
          loan -
            monthlyPrincipal *
              Math.min(yearsUntilRetirement * 12, years * 12)
        )
      : 0;

  // Currency formatting
  const money = (value: number) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(value);

  // Save calculation
  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.push("/auth/login");
        return;
      }

      const { error: saveError } = await supabase
        .from("mortgage_calculations")
        .insert({
          user_id: user.id,
          property_price: price,
          deposit: deposit,
          interest_rate: interest,
          loan_period_years: years,
          current_age: age,
          retirement_age: retirementAge,
          total_mortgage: loan,
          monthly_interest: monthlyInterest,
          monthly_principal: monthlyPrincipal,
          monthly_payment: monthlyPayment,
          payoff_age: age > 0 && years > 0 ? payoffAge : 0,
          years_until_retirement: yearsUntilRetirement,
          remaining_balance_at_retirement: remainingBalance,
        });

      if (saveError) {
        throw saveError;
      }

      setSaved(true);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while saving your calculation.");
    } finally {
      setSaving(false);
    }
  };

  return (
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
          onChange={(e) =>
            setPrice(Math.max(0, Number(e.target.value)))
          }
          className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
        />
      </div>

      {/* DEPOSIT */}
      <div>
        <label className="text-sm text-neutral-300">
          Deposit (%)
        </label>

        <input
          type="number"
          min="0"
          max="100"
          step="1"
          value={depositPercentage}
          onChange={(e) =>
            setDepositPercentage(
              Math.min(100, Math.max(0, Number(e.target.value)))
            )
          }
          className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
        />

        <p className="text-sm text-neutral-400 mt-2">
          Deposit amount: {money(deposit)}
        </p>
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
          onChange={(e) =>
            setInterest(Math.max(0, Number(e.target.value)))
          }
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
          onChange={(e) =>
            setYears(Math.max(0, Number(e.target.value)))
          }
          className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
        />
      </div>

      {/* AGE AND RETIREMENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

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
              onChange={(e) =>
                setAge(Math.max(0, Number(e.target.value)))
              }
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
                setRetirementAge(
                  Math.max(0, Number(e.target.value))
                )
              }
              className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
            />
          </div>
        </div>

        {/* RETIREMENT RESULTS */}
        <div className="border border-white/10 bg-white/[0.04] rounded-2xl p-5 space-y-5">
          <h2 className="text-lg font-semibold">
            Retirement Results
          </h2>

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
              Enter your current age and expected retirement age
              to calculate your retirement results.
            </p>
          )}
        </div>
      </div>

      {/* TOTAL MORTGAGE */}
      <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-5">
        <p className="text-sm text-purple-300">
          Total mortgage
        </p>

        <p className="text-3xl font-bold mt-2">
          {money(loan)}
        </p>
      </div>

      {/* MONTHLY PAYMENT */}
      <div className="bg-white/[0.04] rounded-xl p-5">
        <p className="text-sm text-neutral-400">
          Estimated monthly payment
        </p>

        <p className="text-2xl font-bold mt-2">
          {money(monthlyPayment)}
        </p>

        <p className="text-xs text-neutral-500 mt-2">
          Includes estimated interest and straight-line principal repayment.
        </p>
      </div>

      {/* PAYMENT BREAKDOWN */}
      <div className="grid grid-cols-2 gap-3">

        <div className="bg-white/[0.04] rounded-xl p-4">
          <p className="text-sm text-neutral-400">
            Monthly interest
          </p>

          <p className="font-semibold mt-2">
            {money(monthlyInterest)}
          </p>
        </div>

        <div className="bg-white/[0.04] rounded-xl p-4">
          <p className="text-sm text-neutral-400">
            Monthly principal
          </p>

          <p className="font-semibold mt-2">
            {money(monthlyPrincipal)}
          </p>
        </div>
      </div>

      {/* SMARTLOAN AI */}
      {price > 0 && loan > 0 && years > 0 && (
        <div className="mt-8 border border-purple-500/20 bg-purple-500/5 rounded-2xl p-5">

          <h2 className="text-xl font-bold text-purple-300">
            ✨ SmartLoan AI
          </h2>

          <p className="text-sm text-neutral-400 mt-2 mb-4">
            Get AI-powered insights about your mortgage and retirement planning.
          </p>

          <button
            type="button"
            onClick={() => setShowAI(!showAI)}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl p-4 transition"
          >
            {showAI ? "Close SmartLoan AI" : "✨ Analyze my mortgage"}
          </button>

          {showAI && (
            <div className="mt-6">
              <MortgageAdvisor
                propertyPrice={price}
                depositAmount={deposit}
                mortgageAmount={loan}
                annualInterestRate={interest}
                loanDurationYears={years}
                monthlyPayment={monthlyPayment}
                currentAge={age}
                retirementAge={retirementAge}
                remainingBalanceAtRetirement={remainingBalance}
              />
            </div>
          )}
        </div>
      )}

      {/* SAVE CALCULATION */}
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

        {error && (
          <p className="text-red-400 text-sm mt-4">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
