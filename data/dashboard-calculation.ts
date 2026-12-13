import { CalculatorDashboard } from "@/types/dashbord-cal-type";
import {
  Wallet,
  House,
  Percent,
  TrendingDown,
  CalendarDays,
  Zap,
  Landmark,
  ShieldAlert,
} from "lucide-react";


export const calculators: CalculatorDashboard[] = [
  {
    title: "Interest Rate",
    description: "Calculate your monthly interest.",
    href: "/dashboard/calculators/interest-rate",
    icon: Percent,
  },
  {
    title: "Down Payment",
    description: "Calculate the money you need to buy a home.",
    href: "/dashboard/calculators/down-payment",
    icon: Wallet,
  },
  {
    title: "Risks",
    description:
      "Financial risks that you may face when taking out loans to buy houses, cars, or land.",
    href: "/financial-guide/risks",
    icon: ShieldAlert,
  },
  {
    title: "Mortgage",
    description: "Calculate your mortgage and loan amount.",
    href: "/dashboard/calculators/mortgage",
    icon: House,
  },
  {
    title: "Amortization",
    description: "Calculate your monthly repayments.",
    href: "/dashboard/calculators/amortization",
    icon: TrendingDown,
  },
  {
    title: "Monthly Cost",
    description: "Estimate your total monthly housing costs.",
    href: "/dashboard/calculators/monthly-cost",
    icon: CalendarDays,
  },
  {
    title: "Operating Cost",
    description: "Calculate electricity, heating and other expenses.",
    href: "/dashboard/calculators/operating-cost",
    icon: Zap,
  },
  {
    title: "Bank Comparison",
    description: "Compare mortgage offers from different banks.",
    href: "/dashboard/calculators/bank-comparison",
    icon: Landmark,
  },
];