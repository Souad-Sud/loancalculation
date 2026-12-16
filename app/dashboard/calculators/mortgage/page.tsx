import MortgageCalculatorContent from "@/components/DashboardContent/Mortgage/MortgageCalculatorContent";
import Link from "next/link";

export default function MortgagePage() {
  return (
    <main className="min-h-screen bg-[#08070D] text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="text-purple-400 text-sm">
          ← Back to dashboard
        </Link>

        <h1 className="text-3xl font-bold mt-8">Mortgage</h1>

        <p className="text-neutral-400 mt-2">
          Estimate your mortgage and monthly loan payments.
        </p>

        <MortgageCalculatorContent />
      </div>
    </main>
  );
}
