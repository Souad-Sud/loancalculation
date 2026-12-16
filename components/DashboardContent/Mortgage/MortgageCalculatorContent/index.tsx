"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import RetirementPlanning from "../RetirementPlanning";
import MortgageSummary from "../MortgageSummary";
import MortgageAdvisorSection from "../MortgageAdvisorSection";
import SaveMortgageCalculation from "../SaveMortgageCalculation";
import MortgageInputs from "../MortgageInputs";
import MortgageFormula from "../MotgageFormula";

export default function MortgageCalculatorContent() {
  const [price, setPrice] = useState(0);
  const [depositPercentage, setDepositPercentage] = useState(15);
  const [interest, setInterest] = useState(0);
  const [years, setYears] = useState(0);

  const [age, setAge] = useState(0);
  const [retirementAge, setRetirementAge] = useState(0);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const supabase = createClient();

  // Mortgage calculations
  const deposit = price * (depositPercentage / 100);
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
      <MortgageInputs
        price={price}
        depositPercentage={depositPercentage}
        interest={interest}
        years={years}
        onPriceChange={setPrice}
        onDepositChange={setDepositPercentage}
        onInterestChange={setInterest}
        onYearsChange={setYears}
      />

      <RetirementPlanning
        age={age}
        retirementAge={retirementAge}
        yearsUntilRetirement={yearsUntilRetirement}
        payoffAge={age > 0 && years > 0 ? payoffAge : 0}
        remainingBalance={remainingBalance}
        validAge={validAge}
        onAgeChange={setAge}
        onRetirementAgeChange={setRetirementAge}
        money={money}
      />

      <MortgageSummary
        loan={loan}
        monthlyPayment={monthlyPayment}
        monthlyInterest={monthlyInterest}
        monthlyPrincipal={monthlyPrincipal}
        money={money}
      />
      <MortgageFormula
        price={price}
        depositPercentage={depositPercentage}
        interest={interest}
        years={years}
        money={money}
      />

      <MortgageAdvisorSection
        price={price}
        deposit={deposit}
        loan={loan}
        interest={interest}
        years={years}
        monthlyPayment={monthlyPayment}
        age={age}
        retirementAge={retirementAge}
        remainingBalance={remainingBalance}
      />

      <SaveMortgageCalculation
        saving={saving}
        saved={saved}
        error={error}
        onSave={handleSave}
      />
    </div>
  );
}
