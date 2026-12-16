"use client";

import { menuItems } from "@/data/dashboard-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardNavigation() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-col lg:overflow-visible">
      <p className="hidden px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 lg:block">
        Dashboard
      </p>

      {menuItems.map((item) => {
        const Icon = item.icon;

        const isActive =
          pathname === item.href ||
          (item.href !== "/dashboard" && pathname.startsWith(item.href));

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
  );
}
