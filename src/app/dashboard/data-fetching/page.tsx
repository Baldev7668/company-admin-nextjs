// Suspense import kar rahe hain
import { Suspense } from "react";

// Employees component import kar rahe hain
import EmployeesList from "./EmployeesList";

export default function Page() {

  return (
    <div className="p-6">

      {/* Page heading */}
      <h1 className="mb-2 text-2xl font-bold">
        Employees
      </h1>

      <p className="mb-6 text-gray-500">
        Employee data fetched from API
      </p>

      {/* API response aane tak fallback UI show hoga */}
      <Suspense
        fallback={
          <p className="text-blue-600">
            Loading employees...
          </p>
        }
      >

        {/* Server Component API se data fetch karega */}
        <EmployeesList />

      </Suspense>

    </div>
  );
}