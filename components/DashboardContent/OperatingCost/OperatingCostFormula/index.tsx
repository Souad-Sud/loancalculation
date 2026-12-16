
type OperatingCostFormulaProps = {
  electricity: number;
  heating: number;
  water: number;
  insurance: number;
  other: number;
};

export default function OperatingCostFormula({
  electricity,
  heating,
  water,
  insurance,
  other,
}: OperatingCostFormulaProps) {
  const total = electricity + heating + water + insurance + other;

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-[#12101B] p-6">
      <h2 className="text-xl font-semibold text-white">
        Operating Costs Formula
      </h2>

      <p className="mt-3 text-sm text-neutral-400">
        Your total monthly running costs are calculated by adding
        all your household expenses together.
      </p>

      <div className="mt-6 space-y-4 text-sm">
        <p className="text-purple-400 font-semibold">
          Total Running Costs =
        </p>

        <p className="text-neutral-300">
          Electricity + Heating + Water and Sewage + Insurance + Other
        </p>

        <div className="border-t border-white/10 pt-4">
          <p className="text-neutral-300">
            {electricity.toLocaleString("sv-SE")} +{" "}
            {heating.toLocaleString("sv-SE")} +{" "}
            {water.toLocaleString("sv-SE")} +{" "}
            {insurance.toLocaleString("sv-SE")} +{" "}
            {other.toLocaleString("sv-SE")}
          </p>

          <p className="mt-3 text-xl font-bold text-white">
            = {total.toLocaleString("sv-SE")} kr/month
          </p>
        </div>
      </div>
    </div>
  );
}
