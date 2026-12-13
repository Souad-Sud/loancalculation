import Link from "next/link";

type ProfileHeaderProps = {
  email: string;
  totalCalculations: number;
  onSignOut: () => void;
};

export default function ProfileHeader({
  email,
  totalCalculations,
  onSignOut,
}: ProfileHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <Link href="/" className="text-xl font-bold text-purple-700">
        My Calculator
      </Link>

      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-sm text-gray-500">{email}</span>
        <span className="rounded-full bg-purple-50 px-3 py-1 text-sm font-semibold text-purple-700">
          {totalCalculations} saved
        </span>
        <button
          type="button"
          onClick={onSignOut}
          className="rounded-xl bg-purple-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-purple-800 hover:shadow-md active:scale-95"
        >
          Log out
        </button>
      </div>
    </div>
  );
}
