import Link from "next/link";

export default function CalculatorLinks() {
  return (
    <section className="mb-10 grid gap-4 sm:grid-cols-2">
      <Link
        href="dashboard/calculators/down-payment"
        className="rounded-2xl bg-purple-700 p-5 text-white transition hover:bg-purple-800"
      >
        <p className="text-sm text-purple-200">Calculate</p>
        <h2 className="mt-1 text-lg font-semibold">Down Payment Calculator →</h2>
      </Link>

      <Link
        href="/dashboard/calculators/mortgage"
        className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-purple-300"
      >
        <p className="text-sm text-gray-500">Calculate</p>
        <h2 className="mt-1 text-lg font-semibold text-gray-900">
          Mortgage Calculator →
        </h2>
      </Link>
    </section>
  );
}
 