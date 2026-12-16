type AmortizationFormulaProps = {
  loan: number;
  rate: number;
};

export default function AmortizationFormula({
  loan,
  rate,
}: AmortizationFormulaProps) {
  const monthly = (loan * rate) / 100 / 12;

  return (
    <div className="mt-8 rounded-xl border border-white/10 bg-[#12101B] p-5">
      <h3 className="text-lg font-semibold">How is amortization calculated?</h3>

      <p className="mt-3 text-sm text-neutral-400">
        Monthly amortization is calculated by multiplying the mortgage amount by
        the annual repayment rate and dividing by 12 months.
      </p>

      <div className="mt-5 rounded-lg bg-[#08070D] p-4">
        <p className="text-sm text-purple-300 font-semibold">Formula</p>

        <p className="mt-3 text-white">Monthly amortization =</p>

        <p className="mt-2 text-sm text-neutral-300">
          (Mortgage amount × Annual repayment rate) ÷ 100 ÷ 12
        </p>
      </div>

      <div className="mt-5">
        <h4 className="font-semibold text-sm">Your calculation</h4>

        <p className="mt-2 text-sm text-neutral-400">
          ({loan.toLocaleString("sv-SE")} × {rate}%) ÷ 100 ÷ 12
        </p>

        <p className="mt-3 text-purple-400 font-semibold">
          = {Math.round(monthly).toLocaleString("sv-SE")} SEK per month
        </p>
      </div>

      <p className="mt-5 text-xs text-neutral-500">
        This is a simplified estimate based on a fixed annual repayment rate
        applied to the original mortgage amount. Actual repayment requirements
        may differ.
      </p>
    </div>
  );
}
