
import { calculators } from "@/data/dashboard-calculation";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";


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
