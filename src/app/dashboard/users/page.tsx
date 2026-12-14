
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { verifySession } from "@/lib/session";
import UsersManagement from "@/components/users/UsersManagement";

// Server par session check karne wala component.
async function UsersContent() {
  await connection();
  const session = await verifySession();

  // Login nahi hai to Users page access nahi kar sakta.
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-2">

      <div className="mb-6">
        <p className="text-sm font-medium text-blue-600">
          Company Management
        </p>

        <h1 className="mt-1 text-3xl font-bold text-gray-900">
          Users Management
        </h1>

        <p className="mt-2 text-gray-500">
          Manage employees and their basic information.
        </p>
      </div>

      {/* Client component handles CRUD and search. */}
      <UsersManagement />

    </div>
  );
}

export default function UsersPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-gray-500">
          Loading Users Management...
        </div>
      }
    >
      <UsersContent />
    </Suspense>
  );
}
