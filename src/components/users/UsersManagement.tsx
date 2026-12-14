
"use client";

import { useEffect, useState } from "react";

// DummyJSON se aane wale employee ka data structure.
type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
};

// Form ke andar enter hone wali values.
type UserForm = {
  firstName: string;
  lastName: string;
  email: string;
  age: string;
};

// Empty form ki initial values.
const initialForm: UserForm = {
  firstName: "",
  lastName: "",
  email: "",
  age: "",
};

export default function UsersManagement() {
  // Backend se aane wale employees.
  const [users, setUsers] = useState<User[]>([]);

  // Create/Edit form ki values.
  const [form, setForm] = useState<UserForm>(initialForm);

  // Search input ki value.
  const [search, setSearch] = useState("");

  // API aur form ki loading states.
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Success aur error messages.
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Null = Create mode, ID = Edit mode.
  const [editingId, setEditingId] = useState<number | null>(null);

  // Backend se users load karne ka reusable function.
  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/company-users", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load employees.");
      }

      // DummyJSON GET response ke andar users array hota hai.
      setUsers(Array.isArray(data.users) ? data.users : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // Page open hone par employees load karo.
  useEffect(() => {
    loadUsers();
  }, []);

  // Search ke according users filter karo.
  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase().trim();

    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();

    return (
      fullName.includes(searchText) ||
      user.email.toLowerCase().includes(searchText)
    );
  });

  // Form input change hone par state update karo.
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  // Create aur Update dono isi function se handle honge.
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      // Backend ko clean data bhejo.
      const payload = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        age: Number(form.age),
      };

      // Basic frontend validation.
      if (
        !payload.firstName ||
        !payload.lastName ||
        !payload.email ||
        !Number.isInteger(payload.age) ||
        payload.age < 1
      ) {
        throw new Error("Please enter valid employee details.");
      }

      const isEditing = editingId !== null;

      // Edit ke liye PUT, new employee ke liye POST.
      const response = await fetch(
        isEditing
          ? `/api/company-users/${editingId}`
          : "/api/company-users",
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save employee.");
      }

      if (isEditing) {
        // Updated employee ko existing list mein replace karo.
        setUsers((previousUsers) =>
          previousUsers.map((user) =>
            user.id === editingId ? { ...user, ...data } : user
          )
        );

        setMessage("Employee updated successfully.");
      } else {
        // New employee ko list ke starting mein add karo.
        setUsers((previousUsers) => [data, ...previousUsers]);

        setMessage("Employee created successfully.");
      }

      // Form ko reset karke Create mode mein wapas jao.
      setForm(initialForm);
      setEditingId(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit button click hone par selected employee ka data form mein lao.
  const handleEdit = (user: User) => {
    setEditingId(user.id);

    setForm({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      age: String(user.age),
    });

    setMessage("");
    setError("");
  };

  // Employee delete karne ka function.
  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setMessage("");

      const response = await fetch(`/api/company-users/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete employee.");
      }

      // Successful response ke baad frontend list se employee hatao.
      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== id)
      );

      setMessage("Employee deleted successfully.");

      // Agar deleted employee edit ho raha tha to form reset karo.
      if (editingId === id) {
        setEditingId(null);
        setForm(initialForm);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Edit cancel karke form reset karo.
  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setMessage("");
  };

  return (
    <div className="space-y-6">

      {/* Employee count and search section */}
      <section className="grid gap-4 sm:grid-cols-2">

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Employees</p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {users.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <label
            htmlFor="employee-search"
            className="text-sm font-medium text-gray-700"
          >
            Search Employees
          </label>

          <input
            id="employee-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name or email..."
            className="
              mt-2 w-full rounded-lg border border-gray-300
              px-4 py-2.5 text-sm outline-none
              focus:border-blue-500 focus:ring-2 focus:ring-blue-100
            "
          />
        </div>

      </section>

      {/* Create and Update Employee Form */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {editingId !== null ? "Update Employee" : "Add New Employee"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter employee information below.
            </p>
          </div>

          {editingId !== null && (
            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
              Edit Mode
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">

          <div className="grid gap-4 md:grid-cols-2">

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                First Name
              </label>

              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Last Name
              </label>

              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="employee@company.com"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Age
              </label>

              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="Enter age"
                min="1"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

          </div>

          <div className="flex flex-wrap gap-3">

            <button
              type="submit"
              disabled={saving}
              className="
                rounded-lg bg-blue-600 px-5 py-3
                font-medium text-white transition
                hover:bg-blue-700 disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update Employee"
                  : "Create Employee"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            )}

          </div>
        </form>
      </section>

      {/* Success and error messages */}
      {message && (
        <div
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
        >
          {message}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Employees table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Employees Directory
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Showing {filteredUsers.length} of {users.length} employees
            </p>
          </div>

          <button
            type="button"
            onClick={loadUsers}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Loading employees...
          </div>
        ) : error && users.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={loadUsers}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">
            {search
              ? "No employees match your search."
              : "No employees found."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">Employee</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Age</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredUsers.map((user) => (
                  <tr key={user.id} className="transition hover:bg-gray-50">

                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-3">

                        {/* Employee initials avatar */}
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                          {user.firstName.charAt(0)}
                          {user.lastName.charAt(0)}
                        </div>

                        <div>
                          <p className="font-semibold text-gray-900">
                            {user.firstName} {user.lastName}
                          </p>

                          <p className="text-xs text-gray-500">
                            ID: {user.id}
                          </p>
                        </div>

                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {user.email}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {user.age}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-3">

                        <button
                          type="button"
                          onClick={() => handleEdit(user)}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(user.id)}
                          disabled={deletingId === user.id}
                          className="font-medium text-red-600 hover:text-red-800 disabled:opacity-50"
                        >
                          {deletingId === user.id ? "Deleting..." : "Delete"}
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

      </section>
    </div>
  );
}
