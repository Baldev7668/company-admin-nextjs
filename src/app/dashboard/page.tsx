
export default function DashboardPage() {
  return (
    // Full page background aur minimum height
    <main className="min-h-screen bg-gray-100 p-8">

      {/* Dashboard heading */}
      <h1 className="text-3xl font-bold text-gray-800">
        Dashboard
      </h1>

      {/* Heading ke neeche description */}
      <p className="mt-2 text-gray-500">
        Welcome to your company dashboard.
      </p>

      
{/* Dashboard ke statistics cards ka grid */}
<div className="mt-8 grid grid-cols-2 gap-6">

  {/* Total Users card */}
  <div className="rounded-xl bg-white p-6 shadow">
    <h2 className="text-sm font-medium text-gray-500">
      Total Users
    </h2>

    <p className="mt-3 text-3xl font-bold text-blue-600">
      125
    </p>
  </div>

  {/* Approved Documents card */}
  <div className="rounded-xl bg-white p-6 shadow">
    <h2 className="text-sm font-medium text-gray-500">
      Approved Documents
    </h2>

    <p className="mt-3 text-3xl font-bold text-green-600">
      90
    </p>
  </div>

  {/* Pending Documents card */}
  <div className="rounded-xl bg-white p-6 shadow">
    <h2 className="text-sm font-medium text-gray-500">
      Pending Documents
    </h2>

    <p className="mt-3 text-3xl font-bold text-yellow-600">
      20
    </p>
  </div>

  {/* Rejected Documents card */}
  <div className="rounded-xl bg-white p-6 shadow">
    <h2 className="text-sm font-medium text-gray-500">
      Rejected Documents
    </h2>

    <p className="mt-3 text-3xl font-bold text-red-600">
      15
    </p>
  </div>

</div>

    </main>
  );
}
