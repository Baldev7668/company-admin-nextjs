import { Suspense } from "react";
import { redirect } from "next/navigation";

import { verifySession } from "@/lib/session";
import LogoutButton from "@/components/auth/LogoutButton";

// Session verify karne wala component
async function ProtectedDemoContent() {
  // Server par current user ka session verify karo
  const session = await verifySession();

  // Session nahi hai ya invalid hai to login page par bhejo
  if (!session) {
    redirect("/login");
  }

  // Valid session hai, tabhi private dashboard show karo
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Company Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Protected company area
            </p>
          </div>

          <LogoutButton />
        </div>

        <div className="mt-8 rounded-lg bg-green-50 p-5">
          <h2 className="font-semibold text-green-800">
            Authentication Successful
          </h2>

          <p className="mt-2 text-sm text-green-700">
            Welcome, {session.email}
          </p>

          <p className="mt-1 text-sm text-green-700">
            Your session is valid. You can access this page.
          </p>
        </div>
      </div>
    </main>
  );
}

// Main page component
export default function ProtectedDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-slate-600">Verifying session...</p>
        </div>
      }
    >
      <ProtectedDemoContent />
    </Suspense>
  );
}
