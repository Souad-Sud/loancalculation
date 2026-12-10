
export default function RisksIntro() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#13283a] to-[#101827] p-8 sm:p-12">
      <div className="max-w-3xl">
        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-400">
          Financial Education
        </span>

        <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
          Understanding Financial Risks and Protecting Your Future
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-400">
          Every financial decision involves some level of risk. Whether you
          are borrowing money, investing, saving, or managing everyday
          expenses, understanding potential risks can help you make better
          financial decisions.
        </p>

        <p className="mt-4 leading-7 text-gray-400">
          Learn about common financial risks, discover practical ways to
          manage them, and explore examples that show how unexpected
          situations can affect your finances.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#risk-types"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Explore Financial Risks
          </a>

          <a
            href="#risk-management"
            className="rounded-xl border border-gray-600 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            Learn How to Manage Them
          </a>
        </div>
      </div>
    </section>
  );
}
