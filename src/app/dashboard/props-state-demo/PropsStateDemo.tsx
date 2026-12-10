
"use client";

// React ka useState hook import kar rahe hain
import { useState } from "react";

// Child component import kar rahe hain
import EmployeePreview from "./EmployeePreview";

function PropsStateDemo() {

  // Employee name ko State mein store karenge
  const [name, setName] = useState("");

  // Employee role ko State mein store karenge
  const [role, setRole] = useState("");

  // Form submit hone ke baad message show karenge
  const [message, setMessage] = useState("");

  // Form submit hone par ye function chalega
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {

    // Browser ka default page reload behavior rokna
    event.preventDefault();

    // Empty name ya role check karna
    if (!name.trim() || !role.trim()) {
      setMessage("Please enter employee name and role.");
      return;
    }

    // Success message show karna
    setMessage("Employee added successfully!");
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">

      {/* Left side: Employee Form */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">

        <h2 className="mb-5 text-xl font-bold">
          Employee Form
        </h2>

        {/* Form start - saare inputs aur buttons iske andar rahenge */}
        <form onSubmit={handleSubmit}>

          {/* Name input */}
          <div className="mb-4">

            <label className="mb-2 block text-sm font-medium">
              Employee Name
            </label>

            <input
              type="text"
              placeholder="Enter employee name"

              // Input ki value State se control hogi
              value={name}

              // Input change hone par State update hogi
              onChange={(event) => setName(event.target.value)}

              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />

          </div>

          {/* Role input */}
          <div className="mb-5">

            <label className="mb-2 block text-sm font-medium">
              Employee Role
            </label>

            <input
              type="text"
              placeholder="Enter employee role"

              // Role ki current State value
              value={role}

              // Role change hone par State update
              onChange={(event) => setRole(event.target.value)}

              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />

          </div>

          {/* Form submit button */}
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Add Employee
          </button>

          {/* Form reset karne ka button */}
          <button
            type="button"
            onClick={() => {
              setName("");
              setRole("");
              setMessage("");
            }}
            className="ml-3 rounded-lg border px-5 py-3"
          >
            Reset
          </button>

          {/* Validation ya success message */}
          {message && (
            <p className="mt-4 text-sm font-medium text-blue-600">
              {message}
            </p>
          )}

        </form>
        {/* Form end */}

      </div>

      {/* Right side: Child component */}
      <div>

        <h2 className="mb-5 text-xl font-bold">
          Live Employee Preview
        </h2>

        {/* Parent se Child ko Props bhej rahe hain */}
        <EmployeePreview
          name={name}
          role={role}
        />

      </div>

    </div>
  );
}

export default PropsStateDemo;
