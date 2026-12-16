
import type { ContactMessage } from "@/types/admin";

type ContactMessagesProps = {
  messages: ContactMessage[];
  loading: boolean;
  error: string;
  onDelete: (id: string) => void;
  onRetry: () => void;
};

export default function ContactMessages({
  messages,
  loading,
  error,
  onDelete,
  onRetry,
}: ContactMessagesProps) {
  return (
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
        {loading ? (
          <p className="py-8 text-center text-gray-500">
            Loading messages...
          </p>
        ) : error ? (
          <div className="py-8 text-center">
            <p className="text-red-600">{error}</p>

            <button
              onClick={onRetry}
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
                    onClick={() => onDelete(message.id)}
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
  );
}
