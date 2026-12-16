import {
  LayoutDashboard,
  Wallet,
  House,
  Percent,
  TrendingDown,
  CalendarDays,
  Zap,
  Landmark,
} from "lucide-react";

export const menuItems = [
  {
    name: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Down Payment",
    href: "/dashboard/calculators/down-payment",
    icon: Wallet,
  },
  {
    name: "Mortgage",
    href: "/dashboard/calculators/mortgage",
    icon: House,
  },
  {
    name: "Interest Rate",
    href: "/dashboard/calculators/interest-rate",
    icon: Percent,
  },
  {
    name: "Amortization",
    href: "/dashboard/calculators/amortization",
    icon: TrendingDown,
  },
  {
    name: "Monthly Cost",
    href: "/dashboard/calculators/monthly-cost",
    icon: CalendarDays,
  },
  {
    name: "Operating Cost",
    href: "/dashboard/calculators/operating-cost",
    icon: Zap,
  },
  {
    name: "Bank Comparison",
    href: "/dashboard/calculators/bank-comparison",
    icon: Landmark,
  },
] as const;