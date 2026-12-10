const InsuranceIntro = () => {
  return (
    <section className="mx-auto mb-10 flex w-full max-w-4xl flex-col pt-20 items-center px-4 text-center sm:mt-20 sm:px-6">
      <h1 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
        Understanding Insurance and Its Costs
      </h1>

      <p className="mt-6 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base sm:leading-8">
        Learn how insurance works, understand premiums and deductibles, and
        discover how insurance can protect your finances from unexpected
        expenses.
      </p>

      <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
        <a
          href="#insurance-types"
          className="w-full rounded-xl bg-cyan-500 px-6 py-3 text-center font-semibold text-slate-950 transition-colors hover:bg-cyan-400 sm:w-auto"
        >
          Explore Insurance Types
        </a>

        <a
          href="#insurance-examples"
          className="w-full rounded-xl border border-white/20 px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
        >
          See Cost Examples
        </a>
      </div>
    </section>
  );
};
export default InsuranceIntro;
