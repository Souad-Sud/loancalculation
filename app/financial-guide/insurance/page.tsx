import InsuranceExamples from "@/components/Insurance/InsuranceExamples";
import InsuranceFactors from "@/components/Insurance/InsuranceFactors";
import InsuranceFAQ from "@/components/Insurance/InsuranceFAQ";
import InsuranceIntro from "@/components/Insurance/InsuranceIntro/page";
import InsuranceTypes from "@/components/Insurance/InsuranceType";
import InsuranceCosts from "@/components/Insurance/InsurranceCoast";

export default function InsurancePage() {
  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <InsuranceIntro />

        <InsuranceTypes />

        <InsuranceCosts />

        <InsuranceExamples />

        <InsuranceFactors />

        <InsuranceFAQ />

        <section className="mt-24 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#13283a] to-[#101827] p-8 text-center sm:p-12">
          <h2 className="text-3xl font-bold text-white">
            Make Informed Insurance Decisions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-400">
            Understanding insurance costs, coverage, and policy conditions can
            help you prepare for unexpected expenses and protect your financial
            future.
          </p>

          <a
            href="#insurance-types"
            className="mt-8 inline-flex rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Review Insurance Basics ↑
          </a>
        </section>
      </div>
    </main>
  );
}
