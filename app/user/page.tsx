
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

async function UsersList() {
  const supabase = await createClient();

  const { data: users, error } = await supabase
    .from("users")
    .select("*");

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h1>Users</h1>

      {users?.map((user) => (
        <div key={user.id}>
          {user.name}
        </div>
      ))}
    </div>
  );
}

export default function UsersPage() {
  return (
    <Suspense fallback={<p>Loading users...</p>}>
      <UsersList />
    </Suspense>
  );
}
