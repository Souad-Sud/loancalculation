
type AdminHeaderProps = {
  onLogout: () => void;
};

export default function AdminHeader({
  onLogout,
}: AdminHeaderProps) {
  return (
    <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <p className="text-sm font-bold tracking-widest text-purple-600">
          ADMIN PANEL
        </p>

        <h1 className="mt-1 text-3xl font-bold text-gray-900">
          Admin Dashboard
        </h1>

        <p className="mt-1 text-gray-500">
          Manage registered users and contact messages.
        </p>
      </div>

      <button
        onClick={onLogout}
        className="rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white transition hover:bg-purple-800"
      >
        Log out
      </button>
    </div>
  );
}
