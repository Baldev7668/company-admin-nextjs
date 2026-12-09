import Link from "next/link";

export default function UsersPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-gray-800">
        Users Management
      </h1>

      <p className="mt-3 text-gray-600">
        Manage all company users here.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <Link href="/dashboard/users/101">
          View User 101
        </Link>

        <Link href="/dashboard/users/102">
          View User 102
        </Link>

        <Link href="/dashboard/users/103">
          View User 103
        </Link>
      </div>
    </main>
  );
}