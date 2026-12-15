"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import type { DownPayment, EditType, Mortgage } from "@/types/calculations";
import ProfileHeader from "../ProfileHeader";
import HouseImage from "../HouseImage";
import CalculatorLinks from "../CalculatorLinks";
import DownPaymentHistory from "../DownPaymentHistory";
import MortgageHistory from "../MortgageHistory";
import EditCalculationModal from "../EditCalculationModal";

export default function Profile() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [downPayments, setDownPayments] = useState<DownPayment[]>([]);
  const [mortgages, setMortgages] = useState<Mortgage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editing, setEditing] = useState<EditType | null>(null);
  const [editPrice, setEditPrice] = useState("");
  const [editDeposit, setEditDeposit] = useState("");
  const [editInterest, setEditInterest] = useState("");
  const [editYears, setEditYears] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editRetirementAge, setEditRetirementAge] = useState("");
  const [editSaving, setEditSaving] = useState(false);

  const [houseImage, setHouseImage] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("sv-SE", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setError("");

      // Check whether this tab has an active login session
      const tabSession = sessionStorage.getItem("loan-calculation-tab-session");

      if (tabSession !== "active") {
        await supabase.auth.signOut();
        router.replace("/auth/login");
        return;
      }

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (!active) return;

      if (authError || !user) {
        router.replace("/auth/login");
        return;
      }

      setEmail(user.email ?? "");
      setHouseImage(user.user_metadata?.house_image_url ?? "");

      const [downResult, mortgageResult] = await Promise.all([
        supabase
          .from("down_payment_calculations")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
        supabase
          .from("mortgage_calculations")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
      ]);

      if (!active) return;

      if (downResult.error || mortgageResult.error) {
        setError(
          downResult.error?.message ||
            mortgageResult.error?.message ||
            "Could not load your calculations.",
        );
      } else {
        setDownPayments((downResult.data ?? []) as DownPayment[]);
        setMortgages((mortgageResult.data ?? []) as Mortgage[]);
      }

      setLoading(false);
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [router, supabase]);

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/auth/login");
    router.refresh();
  }

  function openEditDownPayment(item: DownPayment) {
    setEditing({ type: "down", item });
    setEditPrice(String(item.property_price));
    setEditDeposit(String(item.deposit_percentage));
    setEditInterest("");
    setEditYears("");
    setEditAge("");
    setEditRetirementAge("");
    setError("");
  }

  function openEditMortgage(item: Mortgage) {
    setEditing({ type: "mortgage", item });
    setEditPrice(String(item.property_price));
    setEditDeposit(String(item.deposit));
    setEditInterest(String(item.interest_rate));
    setEditYears(String(item.loan_period_years));
    setEditAge(String(item.current_age));
    setEditRetirementAge(String(item.retirement_age));
    setError("");
  }

  async function saveEdit() {
    if (!editing) return;

    const price = Number(editPrice);
    const deposit = Number(editDeposit);

    if (
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isFinite(deposit) ||
      deposit < 0
    ) {
      setError("Please enter a valid property price and deposit.");
      return;
    }

    setEditSaving(true);
    setError("");

    try {
      if (editing.type === "down") {
        if (deposit > 100) {
          setError("Deposit percentage cannot exceed 100%.");
          return;
        }

        const depositAmount = (price * deposit) / 100;
        const mortgageAmount = price - depositAmount;

        const { error } = await supabase
          .from("down_payment_calculations")
          .update({
            property_price: price,
            deposit_percentage: deposit,
            deposit_amount: depositAmount,
            mortgage_amount: mortgageAmount,
            mortgage_percentage: 100 - deposit,
          })
          .eq("id", editing.item.id);

        if (error) {
          setError(error.message);
          return;
        }

        setDownPayments((previous) =>
          previous.map((item) =>
            item.id === editing.item.id
              ? {
                  ...item,
                  property_price: price,
                  deposit_percentage: deposit,
                  deposit_amount: depositAmount,
                  mortgage_amount: mortgageAmount,
                  mortgage_percentage: 100 - deposit,
                }
              : item,
          ),
        );
        setEditing(null);
      } else {
        const interest = Number(editInterest);
        const years = Number(editYears);
        const age = Number(editAge);
        const retirementAge = Number(editRetirementAge);

        if (
          deposit > price ||
          !Number.isFinite(interest) ||
          interest < 0 ||
          !Number.isFinite(years) ||
          years <= 0 ||
          !Number.isFinite(age) ||
          age <= 0 ||
          age > 100 ||
          !Number.isFinite(retirementAge) ||
          retirementAge <= age ||
          retirementAge > 100
        ) {
          setError("Please check your mortgage details.");
          return;
        }

        // This matches the simplified repayment formula in the mortgage calculator.
        const loan = price - deposit;
        const monthlyInterest = (loan * (interest / 100)) / 12;
        const monthlyPrincipal = loan / (years * 12);
        const monthlyPayment = monthlyInterest + monthlyPrincipal;
        const yearsUntilRetirement = retirementAge - age;
        const payoffAge = age + years;
        const remainingBalance = Math.max(
          0,
          loan -
            monthlyPrincipal * Math.min(yearsUntilRetirement * 12, years * 12),
        );

        const { error } = await supabase
          .from("mortgage_calculations")
          .update({
            property_price: price,
            deposit,
            interest_rate: interest,
            loan_period_years: years,
            current_age: age,
            retirement_age: retirementAge,
            total_mortgage: loan,
            monthly_interest: monthlyInterest,
            monthly_principal: monthlyPrincipal,
            monthly_payment: monthlyPayment,
            payoff_age: payoffAge,
            years_until_retirement: yearsUntilRetirement,
            remaining_balance_at_retirement: remainingBalance,
          })
          .eq("id", editing.item.id);

        if (error) {
          setError(error.message);
          return;
        }

        setMortgages((previous) =>
          previous.map((item) =>
            item.id === editing.item.id
              ? {
                  ...item,
                  property_price: price,
                  deposit,
                  interest_rate: interest,
                  loan_period_years: years,
                  current_age: age,
                  retirement_age: retirementAge,
                  total_mortgage: loan,
                  monthly_payment: monthlyPayment,
                  payoff_age: payoffAge,
                  remaining_balance_at_retirement: remainingBalance,
                }
              : item,
          ),
        );
        setEditing(null);
      }
    } finally {
      setEditSaving(false);
    }
  }

  async function deleteCalculation(type: "down" | "mortgage", id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this calculation?",
    );

    if (!confirmed) return;

    const table =
      type === "down" ? "down_payment_calculations" : "mortgage_calculations";

    const { error } = await supabase.from(table).delete().eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    if (type === "down") {
      setDownPayments((previous) => previous.filter((item) => item.id !== id));
    } else {
      setMortgages((previous) => previous.filter((item) => item.id !== id));
    }
  }

  async function uploadHouseImage(file: File) {
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Please choose an image smaller than 5 MB.");
      return;
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      router.replace("/auth/login");
      return;
    }

    setUploadingImage(true);
    setError("");

    try {
      const filePath = `${user.id}/house-${Date.now()}`;

      const { error: uploadError } = await supabase.storage
        .from("house-images")
        .upload(filePath, file);

      if (uploadError) {
        setError(uploadError.message);
        return;
      }

      const { data } = supabase.storage
        .from("house-images")
        .getPublicUrl(filePath);

      const imageUrl = data.publicUrl;

      const { error: updateError } = await supabase.auth.updateUser({
        data: { house_image_url: imageUrl },
      });

      if (updateError) {
        setError(updateError.message);
      } else {
        setHouseImage(imageUrl);
      }
    } finally {
      setUploadingImage(false);
    }
  }

  async function removeHouseImage() {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      router.replace("/auth/login");
      return;
    }

    const { error } = await supabase.auth.updateUser({
      data: { house_image_url: null },
    });

    if (error) {
      setError(error.message);
    } else {
      setHouseImage("");
    }
  }

  const totalCalculations = downPayments.length + mortgages.length;

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading your profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <ProfileHeader
          email={email}
          totalCalculations={totalCalculations}
          onSignOut={handleSignOut}
        />

        <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-purple-100 text-2xl font-bold text-purple-700">
              {email.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-gray-500">Welcome back</p>
              <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
              <p className="mt-1 break-all text-sm text-gray-500">{email}</p>
            </div>
            <div className="rounded-xl bg-purple-50 px-5 py-3">
              <p className="text-xs text-purple-600">Saved calculations</p>
              <p className="text-2xl font-bold text-purple-700">
                {totalCalculations}
              </p>
            </div>
          </div>

          <HouseImage
            imageUrl={houseImage}
            uploading={uploadingImage}
            onUpload={uploadHouseImage}
            onRemove={removeHouseImage}
          />
        </section>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl bg-red-50 p-4 text-red-600"
          >
            {error}
          </div>
        )}

        <CalculatorLinks />

        <DownPaymentHistory
          calculations={downPayments}
          formatCurrency={formatCurrency}
          formatDate={formatDate}
          onEdit={openEditDownPayment}
          onDelete={(id: string) => deleteCalculation("down", id)}
        />

        <MortgageHistory
          calculations={mortgages}
          formatCurrency={formatCurrency}
          formatDate={formatDate}
          onEdit={openEditMortgage}
          onDelete={(id: string) => deleteCalculation("mortgage", id)}
        />

        <footer className="pt-4 text-center text-sm text-gray-400">
          Your calculations are private and only visible to you.
        </footer>
      </div>

      <EditCalculationModal
        editing={editing}
        editPrice={editPrice}
        editDeposit={editDeposit}
        editInterest={editInterest}
        editYears={editYears}
        editAge={editAge}
        editRetirementAge={editRetirementAge}
        editSaving={editSaving}
        onPriceChange={setEditPrice}
        onDepositChange={setEditDeposit}
        onInterestChange={setEditInterest}
        onYearsChange={setEditYears}
        onAgeChange={setEditAge}
        onRetirementAgeChange={setEditRetirementAge}
        onCancel={() => {
          setEditing(null);
          setError("");
        }}
        onSave={saveEdit}
      />
    </main>
  );
}
