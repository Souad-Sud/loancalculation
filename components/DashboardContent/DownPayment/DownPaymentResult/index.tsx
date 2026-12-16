
import type { DownPaymentResultsProps } from "@/types/down-payment";

export default function DownPaymentResults({
  price,
  percentage,
  deposit,
  mortgage,
  mortgagePercentage,
  money,
}: DownPaymentResultsProps) {
  return (
    <div className="mt-8 space-y-4">
      <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-5">
        <p className="text-sm text-purple-300">Your deposit</p>
        <p className="text-3xl font-bold mt-2">
          {money(deposit)}
        </p>
        <p className="text-sm text-neutral-400 mt-2">
          {percentage}% of the property price
        </p>
      </div>

      <div className="bg-white/[0.04] rounded-xl p-5">
        <p className="text-sm text-neutral-400">
          Remaining mortgage
        </p>
        <p className="text-2xl font-bold mt-2">
          {money(mortgage)}
        </p>
        <p className="text-sm text-neutral-500 mt-2">
          {mortgagePercentage}% of the property price
        </p>
      </div>

      <div className="bg-white/[0.04] rounded-xl p-5">
        <p className="text-sm text-neutral-400">
          Total property price
        </p>
        <p className="text-xl font-semibold mt-2">
          {money(price)}
        </p>
      </div>
    </div>
  );
}
