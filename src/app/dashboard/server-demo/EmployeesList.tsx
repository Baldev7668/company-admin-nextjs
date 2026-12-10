
// Ye Server Component hai
// Ismein "use client" nahi lagana hai

export default async function EmployeesList() {

  // Server par API se employees fetch karo
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Users fetch failed");
  }

  // JSON response ko data mein convert karo
  const users = await response.json();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

      {users.map((user: {
        id: number;
        name: string;
        email: string;
      }) => (

        <div
          key={user.id}
          className="rounded-xl bg-white p-5 shadow"
        >
          <h2 className="text-lg font-semibold">
            {user.name}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {user.email}
          </p>
        </div>

      ))}

    </div>
  );
}
