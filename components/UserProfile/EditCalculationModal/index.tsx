"use client";

import type { EditType } from "@/types/calculations";

type Props = {
  editing: EditType | null;
  editPrice: string;
  editDeposit: string;
  editInterest: string;
  editYears: string;
  editAge: string;
  editRetirementAge: string;
  editSaving: boolean;
  onPriceChange: (value: string) => void;
  onDepositChange: (value: string) => void;
  onInterestChange: (value: string) => void;
  onYearsChange: (value: string) => void;
  onAgeChange: (value: string) => void;
  onRetirementAgeChange: (value: string) => void;
  onCancel: () => void;
  onSave: () => void;
};

const inputClass =
  "mt-1 w-full rounded-xl border border-gray-200 bg-white p-3 text-black placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-purple-500";

export default function EditCalculationModal({
  editing,
  editPrice,
  editDeposit,
  editInterest,
  editYears,
  editAge,
  editRetirementAge,
  editSaving,
  onPriceChange,
  onDepositChange,
  onInterestChange,
  onYearsChange,
  onAgeChange,
  onRetirementAgeChange,
  onCancel,
  onSave,
}: Props) {
  if (!editing) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-calculation-title"
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6"
      >
        <h2
          id="edit-calculation-title"
          className="mb-5 text-xl font-bold text-gray-900"
        >
          Edit calculation
        </h2>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm text-gray-600">Property price (SEK)</span>
            <input
              type="number"
              min="1"
              value={editPrice}
              onChange={(event) => onPriceChange(event.target.value)}
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="text-sm text-gray-600">
              {editing.type === "down"
                ? "Deposit percentage (%)"
                : "Deposit amount (SEK)"}
            </span>
            <input
              type="number"
              min="0"
              value={editDeposit}
              onChange={(event) => onDepositChange(event.target.value)}
              className={inputClass}
            />
          </label>

          {editing.type === "mortgage" && (
            <>
              <label className="block">
                <span className="text-sm text-gray-600">Interest rate (%)</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={editInterest}
                  onChange={(event) => onInterestChange(event.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="text-sm text-gray-600">
                  Loan period (years)
                </span>
                <input
                  type="number"
                  min="1"
                  value={editYears}
                  onChange={(event) => onYearsChange(event.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="text-sm text-gray-600">Current age</span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={editAge}
                  onChange={(event) => onAgeChange(event.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="text-sm text-gray-600">Retirement age</span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={editRetirementAge}
                  onChange={(event) =>
                    onRetirementAgeChange(event.target.value)
                  }
                  className={inputClass}
                />
              </label>
            </>
          )}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={editSaving}
            className="flex-1 rounded-xl border border-gray-300 bg-gray-100 py-3 font-semibold text-gray-800 transition-all duration-200 hover:border-purple-400 hover:bg-purple-100 hover:text-purple-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={editSaving}
            className="flex-1 rounded-xl bg-purple-700 py-3 text-white hover:bg-purple-800 disabled:opacity-50"
          >
            {editSaving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
