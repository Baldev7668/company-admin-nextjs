
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-blue-600">
        Company Admin Dashboard
      </h1>

      <p className="mt-4 text-gray-600">
        Welcome to my Next.js project.
      </p>

      {/* Navigation links */}
      <nav className="mt-8 flex flex-col gap-4">
        <Link
          href="/dashboard"
          className="text-blue-600 hover:underline"
        >
          Dashboard
        </Link>

        <Link
          href="/dashboard/users"
          className="text-blue-600 hover:underline"
        >
          Users
        </Link>

        <Link
          href="/dashboard/documents"
          className="text-blue-600 hover:underline"
        >
          Documents
        </Link>
      </nav>
    </main>
  );
}
