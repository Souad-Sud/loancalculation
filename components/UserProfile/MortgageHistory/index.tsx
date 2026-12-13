import Link from "next/link";
import type { Mortgage } from "@/types/calculations";

type Props = {
  calculations: Mortgage[];
  formatCurrency: (value: number) => string;
  formatDate: (value: string) => string;
  onEdit: (item: Mortgage) => void;
  onDelete: (id: string) => void;
};

export default function MortgageHistory({
  calculations,
  formatCurrency,
  formatDate,
  onEdit,
  onDelete,
}: Props) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Mortgage Calculations</h2>
        <span className="text-sm text-gray-500">{calculations.length} saved</span>
      </div>

      {calculations.length === 0 ? (
        <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center">
          <p className="mb-3 text-gray-500">
            You haven't saved any mortgage calculations yet.
          </p>
          <Link
            href="/dashboard/calculators/mortgage"
            className="font-semibold text-purple-700 hover:underline"
          >
            Start calculating →
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {calculations.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <p className="mb-3 text-xs text-gray-400">{formatDate(item.created_at)}</p>
              <p className="text-sm text-gray-500">Property price</p>
              <p className="mb-4 text-xl font-bold text-gray-900">
                {formatCurrency(item.property_price)}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-purple-50 p-3">
                  <p className="text-xs text-purple-600">Monthly payment</p>
                  <p className="font-semibold text-gray-900">{formatCurrency(item.monthly_payment)}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Total mortgage</p>
                  <p className="font-semibold text-gray-900">{formatCurrency(item.total_mortgage)}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Interest rate</p>
                  <p className="font-semibold text-gray-900">{item.interest_rate}%</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Loan period</p>
                  <p className="font-semibold text-gray-900">{item.loan_period_years} years</p>
                </div>
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => onEdit(item)}
                  className="flex-1 rounded-xl bg-purple-50 py-2 font-semibold text-purple-700 hover:bg-purple-100"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  className="flex-1 rounded-xl bg-red-50 py-2 font-semibold text-red-600 hover:bg-red-100"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
