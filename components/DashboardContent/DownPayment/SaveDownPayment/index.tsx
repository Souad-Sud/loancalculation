
import Link from "next/link";
import type { SaveDownPaymentProps } from "@/types/down-payment";

export default function SaveDownPayment({
  saving,
  saved,
  error,
  onSave,
}: SaveDownPaymentProps) {
  return (
    <div className="mt-8">
      <button
        onClick={onSave}
        disabled={saving}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-semibold rounded-xl p-4 transition"
      >
        {saving ? "Saving..." : "Save Calculation"}
      </button>

      {saved && (
        <div className="mt-4 bg-green-500/10 border border-green-500/20 rounded-xl p-4">
          <p className="text-green-400 font-semibold">
            Your calculation is saved!
          </p>

          <Link
            href="/profile"
            className="text-purple-400 underline text-sm mt-2 inline-block"
          >
            Click here to view your profile →
          </Link>
        </div>
      )}

      {error && (
        <p className="text-red-400 text-sm mt-4">
          {error}
        </p>
      )}
    </div>
  );
}
