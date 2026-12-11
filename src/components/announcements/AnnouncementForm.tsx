
"use client";

import { useActionState } from "react";

import {
  createAnnouncement,
  type AnnouncementState,
} from "@/app/actions/announcements";

// Initial form state.
const initialState: AnnouncementState = {
  status: "idle",
  message: "",
};

export default function AnnouncementForm() {

  // Server Action ko form ke saath connect karo.
  const [state, formAction, isPending] = useActionState(
    createAnnouncement,
    initialState
  );

  return (
    <div className="space-y-6">

      <form
        action={formAction}
        className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >

        <div>
          <label
            htmlFor="title"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Announcement Title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={5}
            placeholder="Example: Office meeting tomorrow"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="body"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Description
          </label>

          <textarea
            id="body"
            name="body"
            rows={5}
            required
            placeholder="Write your announcement..."
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Publishing..." : "Publish Announcement"}
        </button>

      </form>

      {/* Server Action ka response show karo. */}
      {state.message && (
        <div
          className={`rounded-lg p-4 text-sm ${
            state.status === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      {/* Successful response ke baad announcement details. */}
      {state.announcement && (
        <div className="rounded-xl border border-green-200 bg-white p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-green-700">
            Published Announcement
          </p>

          <h2 className="mt-2 text-lg font-semibold text-slate-900">
            {state.announcement.title}
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            {state.announcement.body}
          </p>

          <p className="mt-3 text-xs text-slate-400">
            Announcement ID: {state.announcement.id}
          </p>
        </div>
      )}

    </div>
  );
}
