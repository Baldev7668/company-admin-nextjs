import { Suspense } from "react";
import Link from "next/link";

type UserDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

// Dynamic params handle karne wala component
async function UserDetailsContent({ params }: UserDetailsProps) {
  // URL se user ID nikal rahe hain
  const { id } = await params;

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-gray-800">
        User Details
      </h1>

      <p className="mt-4 text-gray-600">
        Selected User ID: {id}
      </p>

      <Link
        href="/dashboard/users"
        className="mt-6 inline-block text-blue-600 hover:underline"
      >
        Back to Users
      </Link>
    </main>
  );
}

// Main page component
export default function UserDetailsPage({ params }: UserDetailsProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <p className="text-gray-600">Loading user details...</p>
        </div>
      }
    >
      <UserDetailsContent params={params} />
    </Suspense>
  );
}
