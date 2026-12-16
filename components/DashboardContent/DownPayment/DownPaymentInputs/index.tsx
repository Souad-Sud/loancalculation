
import type { DownPaymentInputsProps } from "@/types/down-payment";

export default function DownPaymentInputs({
  price,
  percentage,
  onPriceChange,
  onPercentageChange,
}: DownPaymentInputsProps) {
  return (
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
        className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4 outline-none focus:border-purple-500"
      />

      <label className="block text-sm text-neutral-300 mt-8 mb-3">
        Deposit percentage
      </label>

      <select
        value={percentage}
        onChange={(e) =>
          onPercentageChange(Number(e.target.value))
        }
        className="w-full bg-[#08070D] border border-white/10 rounded-xl p-4 outline-none focus:border-purple-500"
      >
        {[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 30, 35, 40, 50].map(
          (value) => (
            <option key={value} value={value}>
              {value}%
            </option>
          )
        )}
      </select>

      <label className="block text-sm text-neutral-300 mt-6">
        Or enter a custom percentage
      </label>

      <input
        type="number"
        min="10"
        max="100"
        step="0.1"
        value={percentage}
        onChange={(e) => {
          const value = Number(e.target.value);

          if (e.target.value === "") {
            onPercentageChange(10);
          } else if (value >= 10 && value <= 100) {
            onPercentageChange(value);
          }
        }}
        className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4 outline-none focus:border-purple-500"
      />

      <p className="text-xs text-neutral-500 mt-2">
        You can enter any percentage between 10% and 100%.
      </p>
    </div>
  );
}
