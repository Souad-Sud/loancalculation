
import type { AdminUser } from "@/types/admin";

type RegisteredUsersProps = {
  users: AdminUser[];
};

export default function RegisteredUsers({
  users,
}: RegisteredUsersProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-lg">
      <div className="border-b border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900">
          Registered Users
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Administrators are excluded from this list.
        </p>
      </div>

      {users.length === 0 ? (
        <p className="p-8 text-center text-gray-500">
          No registered users found.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-purple-50 text-sm text-purple-900">
              <tr>
                <th className="p-4">Username</th>
                <th className="p-4">Email</th>
                <th className="p-4">Registered</th>
                <th className="p-4">Down Payments</th>
                <th className="p-4">Mortgages</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="transition hover:bg-purple-50/50"
                >
                  <td className="p-4 font-semibold text-gray-900">
                    {user.username || "No username"}
                  </td>

                  <td className="p-4 text-gray-600">
                    {user.email || "No email"}
                  </td>

                  <td className="whitespace-nowrap p-4 text-gray-600">
                    {new Date(user.created_at).toLocaleDateString("sv-SE")}
                  </td>

                  <td className="p-4 text-gray-700">
                    {user.downPaymentCount}
                  </td>

                  <td className="p-4 text-gray-700">
                    {user.mortgageCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
