type InterestFormulaProps = {
  loan: number;
  rate: number;
};

export default function InterestFormula({
  loan,
  rate,
}: InterestFormulaProps) {
  const monthly = (loan * rate) / 100 / 12;

  return (
    <div className="mt-8 rounded-xl border border-white/10 bg-[#12101B] p-5">
      <h3 className="text-lg font-semibold">
        How is monthly interest calculated?
      </h3>

      <p className="mt-3 text-sm text-neutral-400">
        Monthly interest is calculated by multiplying the mortgage
        amount by the annual interest rate and dividing by 12.
      </p>

      <div className="mt-5 rounded-lg bg-[#08070D] p-4">
        <p className="text-sm font-semibold text-purple-300">
          Formula
        </p>

        <p className="mt-3 text-sm text-neutral-300">
          Monthly interest = (Mortgage amount × Interest rate) ÷ 100 ÷ 12
        </p>
      </div>

      <div className="mt-5">
        <h4 className="font-semibold text-sm">Your calculation</h4>

        <p className="mt-2 text-sm text-neutral-400">
          ({loan.toLocaleString("sv-SE")} × {rate}%) ÷ 100 ÷ 12
        </p>

        <p className="mt-3 font-semibold text-purple-400">
          = {Math.round(monthly).toLocaleString("sv-SE")} SEK per month
        </p>
      </div>

      <p className="mt-5 text-xs text-neutral-500">
        This is a simplified estimate assuming a constant interest rate
        and loan balance. Actual interest costs may vary.
      </p>
    </div>
  );
}