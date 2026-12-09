export default function Navbar() {
  return (
    // Navbar ka outer container
    <nav className="flex items-center justify-between bg-white px-6 py-4 shadow">

      {/* Left side: Company name */}
      <h1 className="text-xl font-bold text-gray-800">
        Company Admin
      </h1>

      {/* Right side: User profile */}
      <div className="flex items-center gap-3">

        {/* User avatar */}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
          BP
        </div>

        {/* User name */}
        <span className="font-medium text-gray-700">
          Admin
        </span>

      </div>
    </nav>
  );
}
