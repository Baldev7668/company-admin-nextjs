
import Link from "next/link";

// Dashboard ke sidebar ke navigation links
const navigationLinks = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: "▦",
  },
  {
    name: "Users",
    href: "/dashboard/users",
    icon: "♙",
  },
  {
    name: "Documents",
    href: "/dashboard/documents",
    icon: "▤",
  },
  {
    name: "Company Users",
    href: "/dashboard/company-users",
    icon: "♧",
  },
];

export default function Sidebar() {
  return (
    <aside
      className="
        w-full shrink-0 border-b border-gray-200 bg-white
        p-4
        md:min-h-[calc(100vh-73px)] md:w-64
        md:border-b-0 md:border-r md:p-5
      "
    >
      {/* Sidebar heading */}
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Main Menu
        </p>
      </div>

      {/* Navigation links */}
      <nav className="flex gap-2 overflow-x-auto md:flex-col">
        {navigationLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="
              flex shrink-0 items-center gap-3 rounded-lg
              px-4 py-3 text-sm font-medium text-gray-600
              transition hover:bg-blue-50 hover:text-blue-700
            "
          >
            {/* Navigation icon */}
            <span className="text-lg">{item.icon}</span>

            {/* Navigation name */}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* Sidebar bottom information */}
      <div className="mt-8 hidden rounded-xl bg-blue-50 p-4 md:block">
        <p className="text-sm font-semibold text-blue-900">
          Company Admin
        </p>

        <p className="mt-1 text-xs text-blue-700">
          Manage your company operations.
        </p>
      </div>
    </aside>
  );
}
