"use client";

// React hooks import kar rahe hain
import { useEffect, useState } from "react";

// User ka data structure
type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

function UsersApiDemo() {

  // API se aaye users ko store karna
  const [users, setUsers] = useState<User[]>([]);

  // Loading status manage karna
  const [loading, setLoading] = useState(true);

  // Error message manage karna
  const [error, setError] = useState("");

  // Component load hone par API call karna
  useEffect(() => {

    // API fetch function
    const fetchUsers = async () => {

      try {

        // Apni Next.js GET API call karna
        const response = await fetch("/api/users");

        // Response successful nahi hai toh error throw karo
        if (!response.ok) {
          throw new Error("Unable to fetch users");
        }

        // JSON response read karna
        const result = await response.json();

        // API se users State mein save karna
        setUsers(result.data);

      } catch (err) {

        // Error message set karna
        setError("Users load nahi ho paye.");

      } finally {

        // Request complete hone par loading band karna
        setLoading(false);
      }
    };

    // Fetch function execute karna
    fetchUsers();

  }, []);

  // Loading UI
  if (loading) {
    return <p className="p-6">Loading users...</p>;
  }

  // Error UI
  if (error) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  return (
    <div className="rounded-xl border bg-white p-6">

      <h2 className="mb-5 text-xl font-bold">
        Users From My API
      </h2>

      {/* API se aaye users show karna */}
      <div className="space-y-3">

        {users.map((user) => (

          <div
            key={user.id}
            className="rounded-lg border p-4"
          >

            <h3 className="font-bold">
              {user.name}
            </h3>

            <p className="text-sm text-gray-600">
              {user.email}
            </p>

            <p className="mt-1 text-sm text-blue-600">
              {user.role}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default UsersApiDemo;