
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { verifySession } from "@/lib/session";
import DocumentsManagement from "@/components/documents/DocumentsManagement";

// Server par session verify karo.
async function DocumentsContent() {

  // Request-time rendering enable karo.
  await connection();

  const session = await verifySession();

  // Login nahi hai to user ko login page par bhejo.
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-2">

      {/* Page heading */}
      <div className="mb-6">
        <p className="text-sm font-medium text-blue-600">
          Company Management
        </p>

        <h1 className="mt-1 text-3xl font-bold text-gray-900">
          Documents Management
        </h1>

        <p className="mt-2 text-gray-500">
          Review, manage and track company employee documents.
        </p>
      </div>

      {/* Interactive documents module */}
      <DocumentsManagement />

    </div>
  );
}

export default function DocumentsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-gray-500">
          Loading Documents Management...
        </div>
      }
    >
      <DocumentsContent />
    </Suspense>
  );
}
