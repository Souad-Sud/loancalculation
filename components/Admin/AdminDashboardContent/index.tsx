"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import type { AdminData, ContactMessage } from "@/types/admin";
import AdminHeader from "../AdminHeader";
import AdminStats from "../AdminStats";
import RegisteredUsers from "../RegisteredUsers";
import ContactMessages from "../ContactMessages";

export default function AdminDashboardContent() {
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
        setError(err instanceof Error ? err.message : "Something went wrong.");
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
          err instanceof Error ? err.message : "Something went wrong.",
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
      "Are you sure you want to delete this message?",
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `/api/admin/messages?id=${encodeURIComponent(id)}`,
        { method: "DELETE" },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not delete message.");
      }

      setMessages((previous) =>
        previous.filter((message) => message.id !== id),
      );
    } catch (err) {
      window.alert(
        err instanceof Error ? err.message : "Could not delete message.",
      );
    }
  }

  // Loading screen
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <p className="font-semibold text-purple-700">
          Loading admin dashboard...
        </p>
      </main>
    );
  }

  // Error screen
  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 p-6">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <h1 className="mb-3 text-xl font-bold text-red-600">Error</h1>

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
        <AdminHeader onLogout={handleLogout} />

        <AdminStats
          totalUsers={data.totalUsers}
          totalDownPayments={data.totalDownPayments}
          totalMortgages={data.totalMortgages}
        />

        <RegisteredUsers users={data.users} />

        <ContactMessages
          messages={messages}
          loading={messagesLoading}
          error={messagesError}
          onDelete={handleDeleteMessage}
          onRetry={() => window.location.reload()}
        />
      </div>
    </main>
  );
}
