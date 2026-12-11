import { Suspense } from "react";
import { redirect } from "next/navigation";

import { verifySession } from "@/lib/session";
import UsersManagement from "@/components/users/UsersManagement";

// Session verify karne wala async component
async function CompanyUsersContent() {
  // Server par user ka session verify karo
  const session = await verifySession();

  // Login nahi hai to login page par bhejo
  if (!session) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Users Management
          </h1>

          <p className="mt-2 text-slate-600">
            Manage employees in your company.
          </p>
        </div>

        {/* Client Component handles forms and API interactions */}
        <UsersManagement />
      </div>
    </main>
  );
}

// Main page component
export default function CompanyUsersPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-slate-600">Loading users...</p>
        </div>
      }
    >
      <CompanyUsersContent />
    </Suspense>
  );
}
