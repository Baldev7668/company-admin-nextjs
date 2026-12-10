
import { Suspense } from "react";

// Server Component import
import EmployeesList from "./EmployeesList";

// Client Component import
import ClientCounter from "./ClientCounter";

export default function ServerDemoPage() {

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Company Employees
      </h1>

      <p className="mb-8 text-gray-500">
        Employees fetched from server.
      </p>

      {/* Data load hone tak fallback UI dikhega */}
      <Suspense
        fallback={
          <p className="rounded-lg bg-white p-5">
            Loading employees...
          </p>
        }
      >
        {/* Server Component */}
        <EmployeesList />
      </Suspense>

      {/* Interactive Client Component */}
      <ClientCounter />

    </main>
  );
}
