"use client";

// useState import kar rahe hain
import { useState } from "react";

function UserAccess() {

  // User ka role State mein store hoga
  const [role, setRole] = useState("admin");

  // User login hai ya nahi
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div className="max-w-xl rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="mb-5 text-xl font-bold">
        User Access Demo
      </h2>

      {/* Role change karne ka button */}
      <div className="mb-5 flex gap-3">

        <button
          onClick={() => setRole("admin")}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Admin
        </button>

        <button
          onClick={() => setRole("user")}
          className="rounded-lg bg-gray-700 px-4 py-2 text-white"
        >
          Normal User
        </button>

      </div>

      {/* Login / Logout toggle */}
      <button
        onClick={() => setIsLoggedIn(!isLoggedIn)}
        className="mb-5 rounded-lg border px-4 py-2"
      >
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      {/* Ternary: login condition check */}
      {isLoggedIn ? (

        <div className="rounded-lg bg-green-50 p-4">

          <h3 className="font-bold text-green-800">
            Welcome to Dashboard!
          </h3>

          <p className="mt-2 text-green-700">
            Your role: {role}
          </p>

          {/* AND: Sirf Admin ko Delete button dikhana */}
          {role === "admin" && (
            <button className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white">
              Delete User
            </button>
          )}

          {/* Ternary: role ke according message */}
          {role === "admin" ? (
            <p className="mt-3 text-sm text-gray-700">
              You have full admin access.
            </p>
          ) : (
            <p className="mt-3 text-sm text-gray-700">
              You have limited user access.
            </p>
          )}

        </div>

      ) : (

        <div className="rounded-lg bg-yellow-50 p-4">
          <p className="font-medium text-yellow-800">
            Please login to access the dashboard.
          </p>
        </div>

      )}

    </div>
  );
}

export default UserAccess;