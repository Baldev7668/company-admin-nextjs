
"use client";

import { useEffect, useState } from "react";

// Backend se aane wale user ka basic structure.
type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
};

// Form ke fields ka structure.
type UserForm = {
  firstName: string;
  lastName: string;
  email: string;
  age: string;
};

const initialForm: UserForm = {
  firstName: "",
  lastName: "",
  email: "",
  age: "",
};

export default function UsersManagement() {
  // Backend se receive hone wale users.
  const [users, setUsers] = useState<User[]>([]);

  // Form ke andar entered values.
  const [form, setForm] = useState<UserForm>(initialForm);

  // Loading aur error messages.
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Agar editingId null hai to create mode.
  // Agar ID hai to edit mode.
  const [editingId, setEditingId] = useState<number | null>(null);

  // Component load hone par backend se users receive karo.
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/company-users");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load users.");
        }

        // Backend response ke users array ko state mein save karo.
        setUsers(data.users);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  // Form field change hone par state update karo.
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  // Create ya Update operation.
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      // Form values ko backend payload mein convert karo.
      const payload = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        age: Number(form.age),
      };

      // Edit mode mein PUT, otherwise POST.
      const isEditing = editingId !== null;

      const url = isEditing
        ? `/api/company-users/${editingId}`
        : "/api/company-users";

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed.");
      }

      if (isEditing) {
        // Existing user ko updated data se replace karo.
        setUsers((previousUsers) =>
          previousUsers.map((user) =>
            user.id === editingId ? { ...user, ...data } : user
          )
        );

        setMessage("User updated successfully.");
      } else {
        // New user ko list ke starting mein add karo.
        setUsers((previousUsers) => [data, ...previousUsers]);

        setMessage("User created successfully.");
      }

      // Form ko reset karo.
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

  // Existing user ki details form mein load karo.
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

  // User delete operation.
  const handleDelete = async (id: number) => {
    // Accidental deletion se bachne ke liye confirmation.
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const response = await fetch(`/api/company-users/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete user.");
      }

      // Deleted user ko frontend list se remove karo.
      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== id)
      );

      setMessage("User deleted successfully.");

      // Agar isi user ko edit kar rahe the to form reset karo.
      if (editingId === id) {
        setEditingId(null);
        setForm(initialForm);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  // Cancel edit mode.
  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setMessage("");
    setError("");
  };

  return (
    <div className="space-y-8">

      {/* Create / Update User Form */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">
          {editingId !== null ? "Update User" : "Create New User"}
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">

          <div className="grid gap-4 md:grid-cols-2">

            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="First name"
              required
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last name"
              required
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email address"
              required
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Age"
              min="1"
              required
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          <div className="flex flex-wrap gap-3">

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update User"
                  : "Create User"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="rounded-lg border border-slate-300 px-5 py-3 font-medium text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
            )}

          </div>
        </form>
      </section>

      {/* Success / Error Messages */}
      {message && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {message}
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Users List */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-200 p-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Employees
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage company employees.
          </p>
        </div>

        {loading ? (
          <p className="p-6 text-slate-500">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="p-6 text-slate-500">No users found.</p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Age</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {users.map((user) => (
                  <tr key={user.id}>

                    <td className="px-6 py-4 font-medium text-slate-900">
                      {user.firstName} {user.lastName}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {user.email}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {user.age}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-3">

                        <button
                          onClick={() => handleEdit(user)}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(user.id)}
                          className="font-medium text-red-600 hover:text-red-800"
                        >
                          Delete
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
