import Link from "next/link";

export default function DashboardBrand() {
  return (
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
  );
}