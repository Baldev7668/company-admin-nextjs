
import Link from "next/link";

// Reusable StatsCard component import
import StatsCard from "@/components/ui/StatsCard";

export default function DashboardPage() {
  return (
    <div>
      {/* Dashboard page ka main content */}
      <div className="min-h-screen bg-gray-100 p-8">

        {/* Dashboard heading */}
        <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
          Dashboard
        </h1>

        {/* Heading ke neeche description */}
        <p className="mt-2 text-gray-500">
          Welcome to your company dashboard.
        </p>

        {/* Dashboard statistics ka responsive grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* Total Users card */}
          <StatsCard
            title="Total Users"
            value={125}
            valueClassName="text-blue-600"
          />

          {/* Approved Documents card */}
          <StatsCard
            title="Approved Documents"
            value={90}
            valueClassName="text-green-600"
          />

          {/* Pending Documents card */}
          <StatsCard
            title="Pending Documents"
            value={20}
            valueClassName="text-yellow-600"
          />

          {/* Rejected Documents card */}
          <StatsCard
            title="Rejected Documents"
            value={30}
            valueClassName="text-red-600"
          />

        </div>

        {/* Users Management page par navigate karega */}
        <Link
          href="/dashboard/users"
          className="
            mt-8 inline-block rounded-lg bg-blue-600
            px-5 py-3 font-medium text-white
            transition duration-300 hover:bg-blue-800
            focus-visible:outline-2 focus-visible:outline-offset-2
            focus-visible:outline-blue-600
          "
        >
          View All Users
        </Link>

      </div>
    </div>
  );
}
