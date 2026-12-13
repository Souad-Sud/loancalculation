
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type AdminUser = {
  id: string;
  email: string;
  username: string;
  created_at: string;
  downPaymentCount: number;
  mortgageCount: number;
};

type AdminData = {
  totalUsers: number;
  totalDownPayments: number;
  totalMortgages: number;
  users: AdminUser[];
};

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
};

export default function AdminPage() {
  const router = useRouter();
  const supabase = createClient();

  const [data, setData] = useState<AdminData | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(true);

  const [error, setError] = useState("");
  const [messagesError, setMessagesError] = useState("");

  // Load dashboard statistics and registered users
  useEffect(() => {
    async function fetchAdminData() {
      try {
        const response = await fetch("/api/admin/users");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Failed to load dashboard.");
        }

        setData(result);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchAdminData();
  }, []);

  // Load contact messages
  useEffect(() => {
    async function fetchMessages() {
      try {
        const response = await fetch("/api/admin/messages");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Could not load messages.");
        }

        setMessages(result.messages ?? []);
      } catch (err) {
        setMessagesError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setMessagesLoading(false);
      }
    }

    fetchMessages();
  }, []);

  // Logout
  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/auth/login");
    router.refresh();
  }

  // Delete contact message
  async function handleDeleteMessage(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `/api/admin/messages?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not delete message.");
      }

      setMessages((previous) =>
        previous.filter((message) => message.id !== id)
      );
    } catch (err) {
      window.alert(
        err instanceof Error
          ? err.message
          : "Could not delete message."
      );
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <p className="font-semibold text-purple-700">
          Loading admin dashboard...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 p-6">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <h1 className="mb-3 text-xl font-bold text-red-600">
            Error
          </h1>

          <p className="text-gray-700">{error}</p>

          <button
            onClick={() => router.refresh()}
            className="mt-5 rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!data) return null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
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
            onClick={handleLogout}
            className="rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white transition hover:bg-purple-800"
          >
            Log out
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <StatCard
            title="Total Users"
            value={data.totalUsers}
          />

          <StatCard
            title="Down Payment Calculations"
            value={data.totalDownPayments}
          />

          <StatCard
            title="Mortgage Calculations"
            value={data.totalMortgages}
          />
        </div>

        {/* Registered Users */}
        <section className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-lg">
          <div className="border-b border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900">
              Registered Users
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Administrators are excluded from this list.
            </p>
          </div>

          {data.users.length === 0 ? (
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
                  {data.users.map((user) => (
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

        {/* Contact Messages */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-lg">

          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Contact Messages
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Messages submitted by visitors through your Contact page.
              </p>
            </div>

            <span className="w-fit rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
              {messages.length} Messages
            </span>
          </div>

          <div className="p-6">

            {messagesLoading ? (
              <p className="py-8 text-center text-gray-500">
                Loading messages...
              </p>
            ) : messagesError ? (
              <div className="py-8 text-center">
                <p className="text-red-600">{messagesError}</p>

                <button
                  onClick={() => window.location.reload()}
                  className="mt-3 text-sm font-semibold text-purple-700 hover:underline"
                >
                  Try again
                </button>
              </div>
            ) : messages.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-4xl">✉️</p>

                <h3 className="mt-3 font-semibold text-gray-800">
                  No messages yet
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Contact messages will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className="rounded-xl border border-purple-100 bg-purple-50/40 p-5"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">
                          {message.subject}
                        </h3>

                        <p className="mt-2 font-semibold text-purple-700">
                          {message.name}
                        </p>

                        <a
                          href={`mailto:${message.email}`}
                          className="mt-1 block break-all text-sm text-gray-500 hover:text-purple-700"
                        >
                          {message.email}
                        </a>
                      </div>

                      <span className="text-xs text-gray-500">
                        {new Date(message.created_at).toLocaleString("sv-SE")}
                      </span>
                    </div>

                    <div className="mt-4 rounded-lg bg-white p-4">
                      <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-700">
                        {message.message}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap justify-end gap-3">
                      <a
                        href={`mailto:${message.email}?subject=${encodeURIComponent(
                          `Re: ${message.subject}`
                        )}`}
                        className="rounded-lg bg-purple-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-800"
                      >
                        Reply by Email
                      </a>

                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(message.id)}
                        className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </section>

      </div>
    </main>
  );
}

// Statistics card
function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-lg">
      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <p className="mt-3 text-3xl font-bold text-purple-700">
        {value.toLocaleString("sv-SE")}
      </p>
    </div>
  );
}
