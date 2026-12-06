
"use client";

import {
  currencies,
  useCurrency,
} from "@/context/CurrencyContext";

export default function CurrencyDropdown() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="relative mt-5 w-full min-w-0 max-w-[220px] sm:max-w-64">
      <label className="mb-2 block text-sm text-neutral-300">
        Currency
      </label>

      <select
        value={currency}
        onChange={(e) =>
          setCurrency(e.target.value as typeof currency)
        }
        className="block w-full min-w-0 max-w-full appearance-none truncate cursor-pointer rounded-lg border border-purple-300/20 bg-[#15121F] px-3 py-3 pr-9 text-sm text-white outline-none transition focus:border-purple-300"
      >
        {currencies.map((item) => (
          <option
            key={item.code}
            value={item.code}
            className="bg-[#15121F] text-white"
          >
            {item.name} ({item.code})
          </option>
        ))}
      </select>

      <span className="pointer-events-none absolute bottom-3 right-3 text-purple-300">
        ▼
      </span>
    </div>
  );
}
