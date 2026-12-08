
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

const menuItems = [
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
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#08070D] text-white lg:flex">

      {/* LEFT SIDEBAR */}
      <aside className="w-full border-b border-white/10 bg-[#100E18] lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="p-6">
          <Link href="/dashboard">
            <h2 className="text-2xl font-bold">
              Home <span className="text-purple-400">Finance</span>
            </h2>
          </Link>

          <p className="mt-2 text-xs text-neutral-500">
            YOUR FINANCIAL WORKSPACE
          </p>
        </div>

        <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-col lg:overflow-visible">
          <p className="hidden px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 lg:block">
            Dashboard
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all ${
                  isActive
                    ? "bg-purple-500/15 text-purple-300"
                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden border-t border-white/10 p-5 lg:block">
          <p className="text-xs text-neutral-500">
            Plan your next home purchase
          </p>
          <p className="mt-2 text-sm text-purple-300">
            Your home finance tools
          </p>
        </div>
      </aside>

      {/* RIGHT CONTENT AREA */}
      <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
        {children}
      </main>

    </div>
  );
}
