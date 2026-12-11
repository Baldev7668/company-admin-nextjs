"use client";

// React ka useState hook import kar rahe hain
import { useState } from "react";

import { useRouter } from "next/navigation";

function LoginForm() {

  // Email ki value store karne ke liye
  const [email, setEmail] = useState("");

  // Password ki value store karne ke liye
  const [password, setPassword] = useState("");

  // Form submission ka message
  const [message, setMessage] = useState("");

  // Successful login ke baad dashboard par navigate karne ke liye.
const router = useRouter();

  // Login form submit hone par function chalega
// Login form submit hone par API call hogi.
const handleSubmit = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  setMessage("Logging in...");

  try {
    // Backend Login API ko credentials bhejo.
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    // API ne error return kiya to message show karo.
    if (!response.ok) {
      setMessage(data.message || "Login failed.");
      return;
    }

    // Login successful: protected page par jao.
    router.replace("/dashboard/protected-demo");

    // Server se latest route data refresh karo.
    router.refresh();
  } catch {
    setMessage("Unable to connect. Please try again.");
  }
};

  return (
    <div className="w-full max-w-md rounded-xl border bg-white p-8 shadow-sm">

      {/* Form heading */}
      <h1 className="text-2xl font-bold text-gray-800">
        Welcome Back
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Login to access your company dashboard.
      </p>

      {/* Login form */}
      <form onSubmit={handleSubmit} className="mt-6">

        {/* Email field */}
        <div className="mb-5">

          <label className="mb-2 block text-sm font-medium">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            required

            // Email change hone par State update hogi
            onChange={(event) => setEmail(event.target.value)}

            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

        </div>

        {/* Password field */}
        <div className="mb-5">

          <label className="mb-2 block text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            required

            // Password change hone par State update hogi
            onChange={(event) => setPassword(event.target.value)}

            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

        </div>

        {/* Login button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700"
        >
          Login
        </button>

        {/* Form submission message */}
        {message && (
          <p className="mt-4 text-center text-sm text-blue-600">
            {message}
          </p>
        )}

      </form>

    </div>
  );
}

export default LoginForm;