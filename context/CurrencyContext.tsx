
"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export const currencies = [
  { code: "GBP", name: "British Pound", flag: "🇬🇧" },
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "SEK", name: "Swedish Krona", flag: "🇸🇪" },
  { code: "MAD", name: "Moroccan Dirham", flag: "🇲🇦" },
  { code: "USD", name: "US Dollar", flag: "🇺🇸" },
] as const;

export type CurrencyCode =
  (typeof currencies)[number]["code"];

type CurrencyContextType = {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  formatMoney: (amount: number) => string;
};

const CurrencyContext =
  createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [currency, setCurrency] =
    useState<CurrencyCode>("EUR");

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, formatMoney }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);

  if (!context) {
    throw new Error(
      "useCurrency must be used inside CurrencyProvider"
    );
  }

  return context;
}
