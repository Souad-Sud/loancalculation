import type {
  Wallet,
  House,
  Percent,
  TrendingDown,
  CalendarDays,
  Zap,
  Landmark,
  ShieldAlert,
} from "lucide-react";

export type CalculatorDashboard = {
  title: string;
  description: string;
  href: string;
  icon:
    | typeof Wallet
    | typeof House
    | typeof Percent
    | typeof TrendingDown
    | typeof CalendarDays
    | typeof Zap
    | typeof Landmark
    | typeof ShieldAlert;
};