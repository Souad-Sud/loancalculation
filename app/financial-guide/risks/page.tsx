import RisksExamples from "@/components/Risks/RisksExamples";
import RisksFAQ from "@/components/Risks/RisksFAQ";
import RisksIntro from "@/components/Risks/RisksIntro";
import RisksManagement from "@/components/Risks/RisksManagement";
import RisksTips from "@/components/Risks/RisksTips";
import RisksTypes from "@/components/Risks/RisksTypes";

export default function RisksPage() {
  return (
    <main className="min-h-screen  text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <RisksIntro />
        <RisksTypes />
        <RisksManagement />
        <RisksExamples />
        <RisksTips />
        <RisksFAQ />

        <section className="mt-24 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#13283a] to-[#101827] p-8 text-center sm:p-12">
          <h2 className="text-3xl font-bold">
            Take Control of Your Financial Future
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-400">
            Understanding financial risks can help you make informed decisions,
            prepare for unexpected situations, and build greater financial
            stability.
          </p>

          <a
            href="#risk-types"
            className="mt-8 inline-flex rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Explore Financial Risks ↑
          </a>
        </section>
      </div>
    </main>
  );
}
