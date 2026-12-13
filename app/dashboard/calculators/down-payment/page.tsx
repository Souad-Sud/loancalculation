import DownPaymentCalculator from "@/components/DashboardLinks/DownPaymentCalculator";
import Link from "next/link";

export default function DownPaymentPage() {
  return (
    <main className="min-h-screen bg-[#08070D] text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="text-purple-400 text-sm">
          ← Back to dashboard
        </Link>

        <h1 className="text-3xl font-bold mt-8">
          Down Payment
        </h1>

        <p className="text-neutral-400 mt-2">
          Calculate how much money you need to put down for your home.
        </p>

        <DownPaymentCalculator />
      </div>
    </main>
  );
}