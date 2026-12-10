
import AutoLoanCalculator from "@/components/AutoloanCalculator.tsx";
import { calculatorContent } from "@/data/auto-loan-calculator";

import Link from "next/link";

export default function AutoLoanCalculatorPage() {
  const content = calculatorContent;

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-10">
          <Link
            href="/financial-guide/cars-auto"
            className="text-sm text-gray-400 hover:text-cyan-400"
          >
            Cars & Auto
          </Link>
          <span className="mx-3 text-gray-600">/</span>
          <span className="text-sm text-cyan-400">
            {content.title}
          </span>
        </div>

        {/* Hero */}
        <section className="mb-14 max-w-3xl">
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            Car Financing Tools
          </span>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            {content.title}
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            {content.description}
          </p>
        </section>

        {/* Interactive Calculator */}
        <AutoLoanCalculator />

        {/* Overview */}
        <section className="mt-24 max-w-4xl">
          <h2 className="text-3xl font-bold">
            How Does an Auto Loan Calculator Work?
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            {content.overview}
          </p>
        </section>

        {/* Features */}
        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-bold">
            What You Can Calculate
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.features.map((feature, index) => (
              <div
                key={feature}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="text-cyan-400">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-semibold">
                  {feature}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-bold">
            Benefits of Planning Your Car Loan
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {content.benefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-xl border border-white/10 bg-[#111c2e] p-5"
              >
                <span className="mr-3 text-cyan-400">✓</span>
                {benefit}
              </div>
            ))}
          </div>
        </section>

        {/* Back Link */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <Link
            href="/financial-guide/cars-auto"
            className="text-gray-400 transition hover:text-cyan-400"
          >
            ← Back to Cars & Auto
          </Link>
        </div>

      </div>
    </main>
  );
}
