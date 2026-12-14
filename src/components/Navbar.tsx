
export default function Navbar() {
  return (
    <nav
      className="
        sticky top-0 z-30 flex h-[73px]
        items-center justify-between border-b
        border-gray-200 bg-white px-5 shadow-sm sm:px-8
      "
    >
      {/* Company branding */}
      <div>
        <h1 className="text-lg font-bold text-gray-900 sm:text-xl">
          Company Admin
        </h1>

        <p className="hidden text-xs text-gray-500 sm:block">
          Management Portal
        </p>
      </div>

      {/* Admin profile section */}
      <div className="flex items-center gap-3">

        {/* Admin avatar */}
        <div
          className="
            flex h-10 w-10 items-center justify-center
            rounded-full bg-blue-600 font-semibold text-white
          "
        >
          BP
        </div>

        {/* Admin details */}
        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-gray-800">
            Admin
          </p>

          <p className="text-xs text-gray-500">
            Administrator
          </p>
        </div>

      </div>
    </nav>
  );
}
