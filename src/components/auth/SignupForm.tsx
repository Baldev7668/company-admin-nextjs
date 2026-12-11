"use client";

// React ka useState hook import kar rahe hain
import { useState } from "react";

function SignupForm() {

  // Full name store karna
  const [name, setName] = useState("");

  // Email store karna
  const [email, setEmail] = useState("");

  // Password store karna
  const [password, setPassword] = useState("");

  // Confirm password store karna
  const [confirmPassword, setConfirmPassword] = useState("");

  // Form message store karna
  const [message, setMessage] = useState("");

  // Signup form submit hone par function chalega
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {

    // Browser ka default page reload rokna
    event.preventDefault();

    // Password match check karna
    if (password !== confirmPassword) {
      setMessage("Password and confirm password do not match.");
      return;
    }

    // Password ki minimum length check karna
    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    // Abhi sirf frontend validation test ho rahi hai
    setMessage("Signup form validation successful!");
  };

  return (
    <div className="w-full max-w-md rounded-xl border bg-white p-8 shadow-sm">

      {/* Form heading */}
      <h1 className="text-2xl font-bold text-gray-800">
        Create Account
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Register to get started.
      </p>

      {/* Signup form */}
      <form onSubmit={handleSubmit} className="mt-6">

        {/* Full name */}
        <div className="mb-4">

          <label className="mb-2 block text-sm font-medium">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            required
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

        </div>

        {/* Email */}
        <div className="mb-4">

          <label className="mb-2 block text-sm font-medium">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

        </div>

        {/* Password */}
        <div className="mb-4">

          <label className="mb-2 block text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Create password"
            value={password}
            required
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

        </div>

        {/* Confirm password */}
        <div className="mb-5">

          <label className="mb-2 block text-sm font-medium">
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            required
            onChange={(event) => setConfirmPassword(event.target.value)}
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

        </div>

        {/* Signup button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700"
        >
          Create Account
        </button>

        {/* Form message */}
        {message && (
          <p className="mt-4 text-center text-sm text-blue-600">
            {message}
          </p>
        )}

      </form>

    </div>
  );
}

export default SignupForm;