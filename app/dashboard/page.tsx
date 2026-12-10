
import Link from "next/link";
import {
  Wallet,
  House,
  Percent,
  TrendingDown,
  CalendarDays,
  Zap,
  Landmark,
  ArrowUpRight,
  ShieldAlert,
} from "lucide-react";

const calculators = [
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
    description: "financial risks that you may face when taking out loans to buy houses, cars, or land",
    href: "/dashboard/calculators/risks",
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

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl">

      <div className="mb-10">
        <p className="text-sm text-purple-400">
          HOME FINANCE DASHBOARD
        </p>

        <h1 className="mt-3 text-3xl font-bold md:text-4xl">
          Welcome to your dashboard
        </h1>

        <p className="mt-3 text-neutral-400">
          Manage your home buying calculations in one place.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold">
          Your calculators
        </h2>
        <p className="mt-2 text-sm text-neutral-400">
          Select a calculator from the cards or the sidebar.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {calculators.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-2xl border border-white/10 bg-[#12101B] p-6 transition hover:border-purple-500/60 hover:bg-[#191525]"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-purple-500/15 p-3">
                  <Icon className="h-6 w-6 text-purple-400" />
                </div>

                <ArrowUpRight className="h-5 w-5 text-neutral-500 transition group-hover:text-purple-400" />
              </div>

              <h3 className="mt-6 font-semibold">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-neutral-400">
                {item.description}
              </p>

              <p className="mt-6 text-sm text-purple-400">
                Open calculator →
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
