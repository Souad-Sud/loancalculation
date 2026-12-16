import type { RetirementPlanningProps } from "@/types/mortgage";

export default function RetirementPlanning({
  age,
  retirementAge,
  yearsUntilRetirement,
  payoffAge,
  remainingBalance,
  validAge,
  onAgeChange,
  onRetirementAgeChange,
  money,
}: RetirementPlanningProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="border border-purple-500/20 bg-purple-500/5 rounded-2xl p-5 space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-purple-300">
            Age & Retirement Planning
          </h2>

          <p className="text-sm text-neutral-400 mt-1">
            See how your mortgage fits into your retirement plans.
          </p>
        </div>

        <div>
          <label className="text-sm text-neutral-300">
            Your current age
          </label>

          <input
            type="number"
            min="0"
            max="100"
            value={age}
            onChange={(e) =>
              onAgeChange(Math.max(0, Number(e.target.value)))
            }
            className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
          />
        </div>

        <div>
          <label className="text-sm text-neutral-300">
            Expected retirement age
          </label>

          <input
            type="number"
            min="0"
            max="100"
            value={retirementAge}
            onChange={(e) =>
              onRetirementAgeChange(
                Math.max(0, Number(e.target.value))
              )
            }
            className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
          />
        </div>
      </div>

      <div className="border border-white/10 bg-white/[0.04] rounded-2xl p-5 space-y-5">
        <h2 className="text-lg font-semibold">
          Retirement Results
        </h2>

        <div>
          <p className="text-sm text-neutral-400">
            Mortgage paid off at age
          </p>

          <p className="text-2xl font-bold mt-2 text-purple-300">
            {payoffAge}
          </p>
        </div>

        <div>
          <p className="text-sm text-neutral-400">
            Years until retirement
          </p>

          <p className="text-2xl font-bold mt-2">
            {yearsUntilRetirement}
          </p>
        </div>

        <div>
          <p className="text-sm text-neutral-400">
            Mortgage remaining at retirement
          </p>

          <p className="text-2xl font-bold mt-2">
            {money(remainingBalance)}
          </p>
        </div>

        {!validAge && (
          <p className="text-xs text-neutral-500">
            Enter your current age and expected retirement age
            to calculate your retirement results.
          </p>
        )}
      </div>
    </div>
  );
}