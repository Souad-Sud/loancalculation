import type { MortgageSummaryProps } from "@/types/mortgage";

export default function MortgageSummary({
  loan,
  monthlyPayment,
  monthlyInterest,
  monthlyPrincipal,
  money,
}: MortgageSummaryProps) {
  return (
    <>
      <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-5">
        <p className="text-sm text-purple-300">
          Total mortgage
        </p>

        <p className="text-3xl font-bold mt-2">
          {money(loan)}
        </p>
      </div>

      <div className="bg-white/[0.04] rounded-xl p-5">
        <p className="text-sm text-neutral-400">
          Estimated monthly payment
        </p>

        <p className="text-2xl font-bold mt-2">
          {money(monthlyPayment)}
        </p>

        <p className="text-xs text-neutral-500 mt-2">
          Includes estimated interest and straight-line principal repayment.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/[0.04] rounded-xl p-4">
          <p className="text-sm text-neutral-400">
            Monthly interest
          </p>

          <p className="font-semibold mt-2">
            {money(monthlyInterest)}
          </p>
        </div>

        <div className="bg-white/[0.04] rounded-xl p-4">
          <p className="text-sm text-neutral-400">
            Monthly principal
          </p>

          <p className="font-semibold mt-2">
            {money(monthlyPrincipal)}
          </p>
        </div>
      </div>
    </>
  );
}