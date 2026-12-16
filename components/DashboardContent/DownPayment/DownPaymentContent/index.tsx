"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import CalculatorShell from "@/components/CalculatorShell";
import DownPaymentInputs from "../DownPaymentInputs";
import DownPaymentResults from "../DownPaymentResult";
import SaveDownPayment from "../SaveDownPayment";
import DownPaymentFormula from "../DownPaymentFormula";

export default function DownPaymentContent() {
  const [price, setPrice] = useState(3000000);
  const [percentage, setPercentage] = useState(10);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const supabase = createClient();

  // Calculate the deposit and mortgage
  const deposit = (price * percentage) / 100;
  const mortgage = price - deposit;
  const mortgagePercentage = 100 - percentage;

  // Format amounts as Swedish kronor
  const money = (value: number) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(value);

  // Save the calculation to Supabase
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
    <CalculatorShell
      title="Down Payment"
      description="Calculate how much money you need to put down for your home."
    >
      <DownPaymentInputs
        price={price}
        percentage={percentage}
        onPriceChange={setPrice}
        onPercentageChange={setPercentage}
      />

      <DownPaymentResults
        price={price}
        percentage={percentage}
        deposit={deposit}
        mortgage={mortgage}
        mortgagePercentage={mortgagePercentage}
        money={money}
      />
      <DownPaymentFormula price={price} percentage={percentage} money={money} />

      <SaveDownPayment
        saving={saving}
        saved={saved}
        error={error}
        onSave={handleSave}
      />
    </CalculatorShell>
  );
}
