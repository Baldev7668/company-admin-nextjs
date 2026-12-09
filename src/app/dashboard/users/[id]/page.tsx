
import Link from "next/link";

type UserDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UserDetailsPage({
  params,
}: UserDetailsProps) {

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
