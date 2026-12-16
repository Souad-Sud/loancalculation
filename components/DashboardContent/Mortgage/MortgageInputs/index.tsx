import type { MortgageInputsProps } from "@/types/mortgage";

export default function MortgageInputs({
  price,
  depositPercentage,
  interest,
  years,
  onPriceChange,
  onDepositChange,
  onInterestChange,
  onYearsChange,
}: MortgageInputsProps) {
  const deposit = price * (depositPercentage / 100);

  const money = (value: number) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <>
      <div>
        <label className="text-sm text-neutral-300">
          Property price (SEK)
        </label>

        <input
          type="number"
          min="0"
          value={price}
          onChange={(e) =>
            onPriceChange(Math.max(0, Number(e.target.value)))
          }
          className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
        />
      </div>

      <div>
        <label className="text-sm text-neutral-300">
          Deposit (%)
        </label>

        <input
          type="number"
          min="0"
          max="100"
          step="1"
          value={depositPercentage}
          onChange={(e) =>
            onDepositChange(
              Math.min(100, Math.max(0, Number(e.target.value)))
            )
          }
          className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
        />

        <p className="text-sm text-neutral-400 mt-2">
          Deposit amount: {money(deposit)}
        </p>
      </div>

      <div>
        <label className="text-sm text-neutral-300">
          Interest rate (%)
        </label>

        <input
          type="number"
          min="0"
          step="0.1"
          value={interest}
          onChange={(e) =>
            onInterestChange(Math.max(0, Number(e.target.value)))
          }
          className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
        />
      </div>

      <div>
        <label className="text-sm text-neutral-300">
          Loan period (years)
        </label>

        <input
          type="number"
          min="0"
          value={years}
          onChange={(e) =>
            onYearsChange(Math.max(0, Number(e.target.value)))
          }
          className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
        />
      </div>
    </>
  );
}