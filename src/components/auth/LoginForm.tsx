"use client";

// React ka useState hook import kar rahe hain
import { useState } from "react";

function LoginForm() {

  // Email ki value store karne ke liye
  const [email, setEmail] = useState("");

  // Password ki value store karne ke liye
  const [password, setPassword] = useState("");

  // Form submission ka message
  const [message, setMessage] = useState("");

  // Login form submit hone par function chalega
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {

    // Browser ka default page reload rokna
    event.preventDefault();

    // Email aur password empty hain ya nahi check karna
    if (!email.trim() || !password.trim()) {
      setMessage("Please enter email and password.");
      return;
    }

    // Abhi sirf frontend validation test ho rahi hai
    setMessage("Login form validation successful!");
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