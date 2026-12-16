type MonthlyCostFormulaProps = {
  interest: number;
  amortization: number;
  fee: number;
  running: number;
};

export default function MonthlyCostFormula({
  interest,
  amortization,
  fee,
  running,
}: MonthlyCostFormulaProps) {
  const total = interest + amortization + fee + running;

  return (
    <div className="mt-8 rounded-xl border border-white/10 bg-[#12101B] p-5">
      <h3 className="text-lg font-semibold">
        How is the monthly cost calculated?
      </h3>

      <p className="mt-3 text-sm text-neutral-400">
        Your total monthly housing expenses are calculated by adding
        interest, amortization, monthly association fees and running costs.
      </p>

      <div className="mt-5 rounded-lg bg-[#08070D] p-4">
        <p className="text-sm font-semibold text-purple-300">
          Formula
        </p>

        <p className="mt-3 text-sm text-neutral-300">
          Total monthly cost = Interest + Amortization + Association fee + Running costs
        </p>
      </div>

      <div className="mt-5">
        <h4 className="font-semibold text-sm">Your calculation</h4>

        <p className="mt-2 text-sm text-neutral-400">
          {interest.toLocaleString("sv-SE")} +{" "}
          {amortization.toLocaleString("sv-SE")} +{" "}
          {fee.toLocaleString("sv-SE")} +{" "}
          {running.toLocaleString("sv-SE")}
        </p>

        <p className="mt-3 font-semibold text-purple-400">
          = {total.toLocaleString("sv-SE")} SEK per month
        </p>
      </div>
    </div>
  );
}